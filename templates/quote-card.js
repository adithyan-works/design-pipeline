/**
 * Quote Card Template
 *
 * Renders a branded quote card with a pull quote, accent bar, and optional attribution.
 * Text-only design — no illustration zone (illustrationZone: null).
 *
 * Usage:
 *   import { quoteCard } from './quote-card.js';
 *   const { pngBuffer, illustrationZone } = await quoteCard({
 *     quote: 'The average enterprise uses 371 SaaS apps.',
 *     attribution: 'Productiv, 2024',
 *   }, { width: 1200, height: 627 }, brand);
 */

import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { loadFonts } from './fonts.js';

function buildJSX({ quote, attribution, accentColor }, { height }, brand) {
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
        alignItems: 'center',
        justifyContent: 'center',
        padding: '80px',
      },
      children: [
        // Accent bar + quote container
        {
          type: 'div',
          props: {
            style: {
              display: 'flex',
              flexDirection: 'row',
              maxWidth: '85%',
            },
            children: [
              // Accent bar
              {
                type: 'div',
                props: {
                  style: {
                    width: '4px',
                    backgroundColor: accent,
                    borderRadius: '2px',
                    flexShrink: 0,
                  },
                },
              },
              // Quote text + attribution
              {
                type: 'div',
                props: {
                  style: {
                    display: 'flex',
                    flexDirection: 'column',
                    paddingLeft: '28px',
                  },
                  children: [
                    // Quote
                    {
                      type: 'div',
                      props: {
                        style: {
                          fontSize: Math.round(height * 0.065),
                          fontWeight: 600,
                          color: primary,
                          lineHeight: 1.4,
                        },
                        children: `"${quote}"`,
                      },
                    },
                    // Attribution
                    attribution
                      ? {
                          type: 'div',
                          props: {
                            style: {
                              fontSize: Math.round(height * 0.032),
                              fontWeight: 400,
                              color: muted,
                              marginTop: '20px',
                              lineHeight: 1.5,
                            },
                            children: `— ${attribution}`,
                          },
                        }
                      : null,
                  ].filter(Boolean),
                },
              },
            ],
          },
        },
      ],
    },
  };
}

/**
 * Render quote card to PNG buffer
 *
 * @param {Object} data - { quote, attribution?, accentColor? }
 * @param {Object} platform - { width, height }
 * @param {Object} brand - Brand config from brand.json
 * @returns {{ pngBuffer: Buffer, illustrationZone: null }}
 */
export async function quoteCard(data, platform, brand) {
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

  return { pngBuffer, illustrationZone: null };
}
