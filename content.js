/**
 * Content-to-Image Automation (Phase 8)
 *
 * Takes markdown files with YAML frontmatter and generates all platform
 * images automatically — maps content type to templates, builds prompts
 * from illustration hints, renders across all platforms.
 *
 * Frontmatter fields:
 *   type: blog-post | social-post | quote | product-screenshot | carousel
 *   title: "Post title"
 *   subtitle: "Optional subtitle"
 *   stat: "552"               (for stat-based templates)
 *   headline: "apps analyzed" (for stat-based templates)
 *   subtext: "Only 8 support SCIM"
 *   quote: "The full quote text"
 *   attribution: "Jane Doe, CTO"
 *   illustration_hint: "person analyzing dashboard with multiple app icons"
 *   style: stitchflow-editorial  (overrides content type default)
 *   mockupFile: ./mockups/dashboard.html  (for product-screenshot)
 *   tag: "SaaS Management"
 *   platforms: [linkedin_feed, twitter]  (optional subset filter)
 *   slides:                    (for carousel type)
 *     - stat: "552"
 *       headline: "apps found"
 *       illustration_hint: "person discovering apps"
 *     - stat: "187"
 *       headline: "shadow IT"
 *       illustration_hint: "warning signs on screen"
 *
 * Usage:
 *   node content.js content/my-post.md [options]
 *   node content.js content/ [options]           # Process all .md files in directory
 *
 * Options:
 *   --dry-run          Template-only, skip AI
 *   --variations=N     AI variations per item (default: 3)
 *   --output=DIR       Output directory (default: generated/content)
 *   --style=NAME       Override style for all files
 *   --platforms=a,b    Only generate specific platforms
 */

import 'dotenv/config';
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync, statSync } from 'fs';
import { join, basename, extname } from 'path';
import { parse as parseYAML } from 'yaml';
import { render, renderWithVariations, renderCarousel } from './pipeline.js';
import { closeBrowser } from './renderers/playwright.js';

/**
 * Parse a markdown file with YAML frontmatter.
 *
 * @param {string} filePath - Path to .md file
 * @returns {{ frontmatter: Object, body: string }}
 */
export function parseContent(filePath) {
  const raw = readFileSync(filePath, 'utf-8');
  const match = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);

  if (!match) {
    throw new Error(`No YAML frontmatter found in ${filePath}. File must start with ---`);
  }

  const frontmatter = parseYAML(match[1]);
  const body = match[2].trim();

  return { frontmatter, body };
}

/**
 * Load the content type → template mapping.
 */
function loadContentTypes() {
  return JSON.parse(readFileSync('./config/content-types.json', 'utf-8'));
}

/**
 * Map frontmatter to pipeline render jobs.
 *
 * @param {Object} frontmatter - Parsed YAML frontmatter
 * @param {Object} options - CLI options
 * @returns {Object[]} Array of render job configs
 */
export function mapToRenderJobs(frontmatter, options = {}) {
  const contentTypes = loadContentTypes();
  const brand = JSON.parse(readFileSync('./config/brand.json', 'utf-8'));

  const contentType = contentTypes[frontmatter.type];
  if (!contentType) {
    const available = Object.keys(contentTypes).join(', ');
    throw new Error(`Unknown content type: "${frontmatter.type}". Available: ${available}`);
  }

  const style = options.style || frontmatter.style || contentType.defaultStyle;
  const platformFilter = options.platforms || frontmatter.platforms || null;

  const jobs = [];

  // Special case: carousel type
  if (frontmatter.type === 'carousel' && frontmatter.slides) {
    const slidesConfig = contentType.templates.slides;
    const platforms = filterPlatforms(slidesConfig.platforms, platformFilter);

    for (const [platformName, dims] of Object.entries(platforms)) {
      jobs.push({
        type: 'carousel',
        template: slidesConfig.template,
        slides: frontmatter.slides.map(slide => ({
          data: buildTemplateData(slide, frontmatter),
          styleVars: buildStyleVars(slide),
        })),
        style,
        platform: dims,
        platformName,
        brand,
      });
    }
    return jobs;
  }

  // Standard content types: iterate template groups
  for (const [groupName, groupConfig] of Object.entries(contentType.templates)) {
    const platforms = filterPlatforms(groupConfig.platforms, platformFilter);

    for (const [platformName, dims] of Object.entries(platforms)) {
      const data = buildTemplateData(frontmatter, frontmatter);

      // Build styleVars from illustration_hint
      const styleVars = buildStyleVars(frontmatter);

      jobs.push({
        type: 'single',
        template: groupConfig.template,
        data,
        style: groupConfig.template === 'ui-mockup' ? null : style,
        styleVars,
        platform: dims,
        platformName,
        brand,
        groupName,
      });
    }
  }

  return jobs;
}

/**
 * Build template data from frontmatter fields.
 */
function buildTemplateData(source, root) {
  const data = {};

  // Stat card fields
  if (source.stat) data.stat = String(source.stat);
  if (source.headline) data.headline = source.headline;
  if (source.subtext) data.subtext = source.subtext;

  // Quote card fields
  if (source.quote) data.quote = source.quote;
  if (source.attribution) data.attribution = source.attribution;

  // Hero / OG fields
  if (source.title || root.title) data.title = source.title || root.title;
  if (source.subtitle || root.subtitle) data.subtitle = source.subtitle || root.subtitle;
  if (source.tag || root.tag) data.tag = source.tag || root.tag;

  // UI mockup fields
  if (source.mockupFile) data.mockupFile = source.mockupFile;
  if (source.mockupURL) data.mockupURL = source.mockupURL;
  if (source.mockupHTML) data.mockupHTML = source.mockupHTML;
  if (source.showBrowserChrome !== undefined) data.showBrowserChrome = source.showBrowserChrome;
  if (source.caption) data.caption = source.caption;

  return data;
}

/**
 * Build style variables from frontmatter illustration_hint.
 */
function buildStyleVars(source) {
  if (!source.illustration_hint) return {};

  return {
    subject: source.illustration_hint,
    scene: source.scene || '',
    composition: source.composition || '',
    mood: source.mood || '',
  };
}

/**
 * Filter platforms to only requested ones.
 */
function filterPlatforms(platforms, filter) {
  if (!filter || filter.length === 0) return platforms;

  const filtered = {};
  for (const name of filter) {
    if (platforms[name]) {
      filtered[name] = platforms[name];
    }
  }
  return Object.keys(filtered).length > 0 ? filtered : platforms;
}

/**
 * Process a single content file → all platform images.
 *
 * @param {string} filePath - Path to .md file
 * @param {Object} options
 * @param {string} [options.outputDir] - Output directory
 * @param {boolean} [options.dryRun] - Skip AI generation
 * @param {number} [options.variations] - AI variations count
 * @param {string} [options.style] - Style override
 * @param {string[]} [options.platforms] - Platform filter
 * @returns {Promise<Object>} Results summary
 */
export async function processContent(filePath, options = {}) {
  const {
    outputDir = './generated/content',
    dryRun = false,
    variations = 3,
    style,
    platforms,
  } = options;

  const { frontmatter, body } = parseContent(filePath);
  const slug = basename(filePath, extname(filePath));

  console.log(`\nProcessing: ${filePath}`);
  console.log(`  Type: ${frontmatter.type}`);
  console.log(`  Title: ${frontmatter.title || '(none)'}`);

  // Create output directory for this content piece
  const contentOutputDir = join(outputDir, slug);
  mkdirSync(contentOutputDir, { recursive: true });

  // Map frontmatter to render jobs
  const jobs = mapToRenderJobs(frontmatter, { style, platforms });
  console.log(`  Jobs: ${jobs.length} render tasks`);

  const results = { slug, type: frontmatter.type, outputs: {} };

  for (let i = 0; i < jobs.length; i++) {
    const job = jobs[i];
    const jobLabel = job.type === 'carousel'
      ? `carousel-${job.platformName}`
      : `${job.groupName}-${job.platformName}`;

    console.log(`\n  [${i + 1}/${jobs.length}] ${jobLabel} (${job.platform.width}x${job.platform.height})`);

    if (job.type === 'carousel') {
      // Carousel rendering
      const slideBuffers = await renderCarousel({
        template: job.template,
        slides: job.slides,
        style: dryRun ? null : job.style,
        platform: job.platform,
        brand: job.brand,
      });

      const files = [];
      for (let s = 0; s < slideBuffers.length; s++) {
        const filename = `${slug}-${job.platformName}-slide${s + 1}.png`;
        writeFileSync(join(contentOutputDir, filename), slideBuffers[s]);
        files.push(filename);
        console.log(`    Slide ${s + 1}: ${(slideBuffers[s].length / 1024).toFixed(0)} KB`);
      }
      results.outputs[jobLabel] = files;
    } else if (dryRun || !job.style) {
      // Template-only (dry run or no style = no AI)
      const buffer = await render({
        template: job.template,
        data: job.data,
        platform: job.platform,
        brand: job.brand,
      });
      const filename = `${slug}-${jobLabel}-${job.platform.width}x${job.platform.height}.png`;
      writeFileSync(join(contentOutputDir, filename), buffer);
      results.outputs[jobLabel] = [filename];
      console.log(`    Output: ${(buffer.length / 1024).toFixed(0)} KB`);
    } else {
      // Full render with AI variations
      const buffers = await renderWithVariations({
        template: job.template,
        data: job.data,
        style: job.style,
        styleVars: job.styleVars,
        platform: job.platform,
        brand: job.brand,
        variations,
      });

      const files = [];
      for (let v = 0; v < buffers.length; v++) {
        const filename = `${slug}-${jobLabel}-v${v + 1}-${job.platform.width}x${job.platform.height}.png`;
        writeFileSync(join(contentOutputDir, filename), buffers[v]);
        files.push(filename);
        console.log(`    Variation ${v + 1}: ${(buffers[v].length / 1024).toFixed(0)} KB`);
      }
      results.outputs[jobLabel] = files;
    }
  }

  // Save manifest for this content piece
  const manifest = {
    source: filePath,
    type: frontmatter.type,
    title: frontmatter.title,
    processedAt: new Date().toISOString(),
    dryRun,
    outputs: results.outputs,
  };
  writeFileSync(join(contentOutputDir, 'manifest.json'), JSON.stringify(manifest, null, 2));

  return results;
}

/**
 * Process multiple content files (directory or file list).
 *
 * @param {string[]} paths - File or directory paths
 * @param {Object} options - Same as processContent options
 * @returns {Promise<Object[]>} Array of results
 */
export async function processContentBatch(paths, options = {}) {
  const files = [];

  for (const p of paths) {
    if (statSync(p).isDirectory()) {
      const mdFiles = readdirSync(p)
        .filter(f => f.endsWith('.md'))
        .map(f => join(p, f));
      files.push(...mdFiles);
    } else {
      files.push(p);
    }
  }

  if (files.length === 0) {
    console.log('No .md files found.');
    return [];
  }

  console.log(`Processing ${files.length} content file(s)...`);

  const results = [];
  for (const file of files) {
    const result = await processContent(file, options);
    results.push(result);
  }

  return results;
}

// --- CLI entry point ---
if (process.argv[1]?.includes('content.js')) {
  const args = process.argv.slice(2);
  const paths = args.filter(a => !a.startsWith('--'));
  const dryRun = args.includes('--dry-run');

  const outputArg = args.find(a => a.startsWith('--output='));
  const outputDir = outputArg ? outputArg.split('=')[1] : './generated/content';

  const variationsArg = args.find(a => a.startsWith('--variations='));
  const variations = variationsArg ? parseInt(variationsArg.split('=')[1], 10) : 3;

  const styleArg = args.find(a => a.startsWith('--style='));
  const style = styleArg ? styleArg.split('=')[1] : undefined;

  const platformsArg = args.find(a => a.startsWith('--platforms='));
  const platforms = platformsArg ? platformsArg.split('=')[1].split(',') : undefined;

  if (paths.length === 0) {
    console.log('Content-to-Image Automation');
    console.log('');
    console.log('Usage:');
    console.log('  node content.js <file.md>           Process a single content file');
    console.log('  node content.js <dir/>               Process all .md files in directory');
    console.log('  node content.js file1.md file2.md    Process multiple files');
    console.log('');
    console.log('Options:');
    console.log('  --dry-run            Template-only, skip AI generation');
    console.log('  --variations=N       AI variations per item (default: 3)');
    console.log('  --output=DIR         Output directory (default: generated/content)');
    console.log('  --style=NAME         Override style for all files');
    console.log('  --platforms=a,b      Only generate specific platforms');
    console.log('');
    console.log('Frontmatter format:');
    console.log('  ---');
    console.log('  type: blog-post');
    console.log('  title: "How SaaS Sprawl Happens"');
    console.log('  illustration_hint: "person overwhelmed by app icons"');
    console.log('  ---');
    console.log('');
    console.log('Content types: blog-post, social-post, quote, product-screenshot, carousel');
    process.exit(0);
  }

  processContentBatch(paths, { outputDir, dryRun, variations, style, platforms })
    .then(async results => {
      await closeBrowser().catch(() => {});
      console.log('\n=== Done ===');
      console.log(`Processed: ${results.length} file(s)`);
      const totalOutputs = results.reduce(
        (sum, r) => sum + Object.values(r.outputs).reduce((s, files) => s + files.length, 0),
        0
      );
      console.log(`Total images: ${totalOutputs}`);
      console.log(`Output: ${outputDir}/`);
    })
    .catch(async err => {
      console.error('Content processing failed:', err);
      await closeBrowser().catch(() => {});
      process.exit(1);
    });
}
