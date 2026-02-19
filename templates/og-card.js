/**
 * OG Card Template
 *
 * Renders a clean Open Graph / link preview card with title, description,
 * and brand logo area. Optimized for legibility at small preview sizes.
 * Right 30% is left transparent for optional AI illustration.
 *
 * Usage:
 *   import { ogCard } from './og-card.js';
 *   const { pngBuffer, illustrationZone } = await ogCard({
 *     title: 'SaaS Management for IT Teams',
 *     description: 'Automate user provisioning across 371 apps.',
 *   }, { width: 1200, height: 630 }, brand);
 */

import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { loadFonts } from './fonts.js';

function buildJSX({ title, description, accentColor }, { width, height }, brand) {
  const bg = brand.colors.background;
  const primary = brand.colors.primary;
  const muted = brand.colors.muted;
  const accent = accentColor || brand.colors.accent;
  const border = brand.colors.border;

  return {
    type: 'div',
    props: {
      style: {
        width: '100%',
        height: '100%',
        display: 'flex',
        backgroundColor: bg,
        fontFamily: 'Geist',
        position: 'relative',
      },
      children: [
        // Bottom accent line
        {
          type: 'div',
          props: {
            style: {
              position: 'absolute',
              bottom: '0',
              left: '0',
              width: '100%',
              height: '4px',
              backgroundColor: accent,
            },
          },
        },
        // Left content (70%)
        {
          type: 'div',
          props: {
            style: {
              width: '70%',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              padding: '60px',
            },
            children: [
              // Brand name
              {
                type: 'div',
                props: {
                  style: {
                    fontSize: Math.round(height * 0.032),
                    fontWeight: 600,
                    color: accent,
                    textTransform: 'uppercase',
                    letterSpacing: '2px',
                    marginBottom: '20px',
                  },
                  children: brand.name,
                },
              },
              // Title
              {
                type: 'div',
                props: {
                  style: {
                    fontSize: Math.round(height * 0.07),
                    fontWeight: 700,
                    color: primary,
                    lineHeight: 1.2,
                  },
                  children: title,
                },
              },
              // Description
              description
                ? {
                    type: 'div',
                    props: {
                      style: {
                        fontSize: Math.round(height * 0.035),
                        fontWeight: 400,
                        color: muted,
                        marginTop: '16px',
                        lineHeight: 1.5,
                      },
                      children: description,
                    },
                  }
                : null,
            ].filter(Boolean),
          },
        },
      ],
    },
  };
}

/**
 * Render OG card to PNG buffer
 *
 * @param {Object} data - { title, description?, accentColor? }
 * @param {Object} platform - { width, height }
 * @param {Object} brand - Brand config from brand.json
 * @returns {{ pngBuffer: Buffer, illustrationZone: Object }}
 */
export async function ogCard(data, platform, brand) {
  const { width, height } = platform;

  const jsx = buildJSX(data, platform, brand);

  const svg = await satori(jsx, {
    width,
    height,
    fonts: loadFonts(),
  });

  const resvg = new Resvg(svg, {
    fitTo: { mode: 'width', value: width },
  });
  const pngBuffer = resvg.render().asPng();

  const illustrationZone = {
    left: Math.round(width * 0.7),
    top: 0,
    width: Math.round(width * 0.3),
    height: height,
  };

  return { pngBuffer, illustrationZone };
}
