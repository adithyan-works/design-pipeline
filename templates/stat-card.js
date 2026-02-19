/**
 * Stat Card Template
 *
 * Renders a branded stat card with a large number, headline, and subtext.
 * The right 40% is left transparent for AI illustration compositing.
 *
 * Usage:
 *   import { statCard } from './stat-card.js';
 *   const { pngBuffer, illustrationZone } = await statCard({
 *     stat: '552',
 *     headline: 'apps analyzed',
 *     subtext: 'Only 8 support SCIM natively',
 *   }, { width: 1200, height: 627 }, brand);
 */

import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { loadFonts } from './fonts.js';

function buildJSX({ stat, headline, subtext, accentColor }, { height }, brand) {
  const bg = brand.colors.background;
  const primary = brand.colors.primary;
  const muted = brand.colors.muted;
  const accent = accentColor || brand.colors.accent;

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
        // Left content (60%)
        {
          type: 'div',
          props: {
            style: {
              width: '60%',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              padding: '60px',
            },
            children: [
              // Big stat
              {
                type: 'div',
                props: {
                  style: {
                    fontSize: Math.round(height * 0.22),
                    fontWeight: 700,
                    color: accent,
                    lineHeight: 1.0,
                  },
                  children: stat,
                },
              },
              // Headline
              {
                type: 'div',
                props: {
                  style: {
                    fontSize: Math.round(height * 0.065),
                    fontWeight: 700,
                    color: primary,
                    marginTop: '16px',
                    lineHeight: 1.3,
                  },
                  children: headline,
                },
              },
              // Subtext
              subtext
                ? {
                    type: 'div',
                    props: {
                      style: {
                        fontSize: Math.round(height * 0.038),
                        fontWeight: 400,
                        color: muted,
                        marginTop: '12px',
                        lineHeight: 1.5,
                      },
                      children: subtext,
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
 * Render stat card to PNG buffer
 *
 * @param {Object} data - { stat, headline, subtext?, accentColor? }
 * @param {Object} platform - { width, height }
 * @param {Object} brand - Brand config from brand.json
 * @returns {{ pngBuffer: Buffer, illustrationZone: Object }}
 */
export async function statCard(data, platform, brand) {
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
    left: Math.round(width * 0.6),
    top: 0,
    width: Math.round(width * 0.4),
    height: height,
  };

  return { pngBuffer, illustrationZone };
}
