/**
 * Hero with Illustration Template
 *
 * Renders a branded blog hero with title, subtitle, and an illustration zone
 * on the right (45%). Designed for blog headers and featured images.
 *
 * Usage:
 *   import { hero } from './hero.js';
 *   const { pngBuffer, illustrationZone } = await hero({
 *     title: 'Why SCIM Alone Won't Fix Your SaaS Sprawl',
 *     subtitle: 'A deep dive into the gaps between provisioning and reality.',
 *   }, { width: 1200, height: 627 }, brand);
 */

import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { loadFonts } from './fonts.js';

function buildJSX({ title, subtitle, tag, accentColor }, { height }, brand) {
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
        // Left content (55%)
        {
          type: 'div',
          props: {
            style: {
              width: '55%',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              padding: '60px',
            },
            children: [
              // Tag / category label
              tag
                ? {
                    type: 'div',
                    props: {
                      style: {
                        fontSize: Math.round(height * 0.028),
                        fontWeight: 600,
                        color: accent,
                        textTransform: 'uppercase',
                        letterSpacing: '1.5px',
                        marginBottom: '16px',
                      },
                      children: tag,
                    },
                  }
                : null,
              // Title
              {
                type: 'div',
                props: {
                  style: {
                    fontSize: Math.round(height * 0.075),
                    fontWeight: 700,
                    color: primary,
                    lineHeight: 1.2,
                  },
                  children: title,
                },
              },
              // Subtitle
              subtitle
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
                      children: subtitle,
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
 * Render hero image to PNG buffer
 *
 * @param {Object} data - { title, subtitle?, tag?, accentColor? }
 * @param {Object} platform - { width, height }
 * @param {Object} brand - Brand config from brand.json
 * @returns {{ pngBuffer: Buffer, illustrationZone: Object }}
 */
export async function hero(data, platform, brand) {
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
    left: Math.round(width * 0.55),
    top: 0,
    width: Math.round(width * 0.45),
    height: height,
  };

  return { pngBuffer, illustrationZone };
}
