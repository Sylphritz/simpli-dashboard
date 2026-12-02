import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  turbopack: {
    rules: {
      '*.svg': {
        as: '*.js',
        loaders: [
          {
            loader: '@svgr/webpack',
            options: {
              // Material Symbols SVGs have no fill (defaults to black);
              // make them inherit the CSS text color instead.
              svgProps: { fill: 'currentColor' },
            },
          },
        ],
      },
    },
  },
}

export default nextConfig
