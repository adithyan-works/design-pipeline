/**
 * Carousel Slide Template
 *
 * Renders a single carousel slide with slide counter, progress dots,
 * title, body, and bottom illustration zone (40% height).
 * Designed for consistent visual DNA across a set of slides.
 *
 * Usage:
 *   import { carouselSlide } from './carousel-slide.js';
 *   const { pngBuffer, illustrationZone } = await carouselSlide({
 *     title: 'Step 1: Discover Shadow IT',
 *     body: 'Find apps your team uses that IT never approved.',
 *     slideNumber: 1,
 *     totalSlides: 4,
 *   }, { width: 1080, height: 1080 }, brand);
 */

import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { loadFonts } from './fonts.js';

function buildProgressDots(slideNumber, totalSlides, accent, muted) {
  const dots = [];
  for (let i = 1; i <= totalSlides; i++) {
    dots.push({
      type: 'div',
      props: {
        style: {
          width: '8px',
          height: '8px',
          borderRadius: '4px',
          backgroundColor: i === slideNumber ? accent : muted,
          opacity: i === slideNumber ? 1 : 0.3,
          marginLeft: i > 1 ? '8px' : '0',
        },
      },
    });
  }
  return dots;
}

function buildJSX({ title, body, slideNumber, totalSlides, accentColor }, { height }, brand) {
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
        flexDirection: 'column',
        backgroundColor: bg,
        fontFamily: 'Geist',
      },
      children: [
        // Top nav bar: slide counter + progress dots
        {
          type: 'div',
          props: {
            style: {
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '32px 40px',
            },
            children: [
              // Slide counter
              {
                type: 'div',
                props: {
                  style: {
                    fontSize: '14px',
                    fontWeight: 500,
                    color: muted,
                  },
                  children: `${slideNumber} / ${totalSlides}`,
                },
              },
              // Progress dots
              {
                type: 'div',
                props: {
                  style: {
                    display: 'flex',
                    alignItems: 'center',
                  },
                  children: buildProgressDots(slideNumber, totalSlides, accent, muted),
                },
              },
            ],
          },
        },
        // Content area (fills remaining 60%)
        {
          type: 'div',
          props: {
            style: {
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              padding: '0 60px',
              height: `${Math.round(height * 0.6) - 76}px`,
            },
            children: [
              // Title
              {
                type: 'div',
                props: {
                  style: {
                    fontSize: Math.round(height * 0.055),
                    fontWeight: 700,
                    color: primary,
                    lineHeight: 1.3,
                    textAlign: 'center',
                  },
                  children: title,
                },
              },
              // Body
              body
                ? {
                    type: 'div',
                    props: {
                      style: {
                        fontSize: Math.round(height * 0.03),
                        fontWeight: 400,
                        color: muted,
                        marginTop: '16px',
                        lineHeight: 1.5,
                        textAlign: 'center',
                        maxWidth: '80%',
                      },
                      children: body,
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
 * Render carousel slide to PNG buffer
 *
 * @param {Object} data - { title, body?, slideNumber, totalSlides, accentColor? }
 * @param {Object} platform - { width, height }
 * @param {Object} brand - Brand config from brand.json
 * @returns {{ pngBuffer: Buffer, illustrationZone: Object }}
 */
export async function carouselSlide(data, platform, brand) {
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
    left: 0,
    top: Math.round(height * 0.6),
    width: width,
    height: Math.round(height * 0.4),
  };

  return { pngBuffer, illustrationZone };
}
