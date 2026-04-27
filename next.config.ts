/**
 * LaunchKits Site Framework
 * https://launchkits.dev
 * MIT License
 */

import type { NextConfig } from "next";

if (process.env.NODE_ENV === 'development') {
  console.log(`
  \x1b[33m╔══════════════════════════════════════════╗
  ║  \x1b[1mLaunchKits Site\x1b[22m v1.0                    ║
  ║  \x1b[4mhttps://launchkits.dev\x1b[24m                  ║
  ║                                          ║
  ║  Preset: \x1b[36m${process.env.NEXT_PUBLIC_PRESET || 'agency'}\x1b[33m                          ║
  ║  Add tools: \x1b[36mlaunchkits.dev/tools\x1b[33m          ║
  ╚══════════════════════════════════════════╝\x1b[0m
  `)
}

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: "frame-ancestors 'self' https://launchkits.dev https://*.launchkits.dev https://*.vercel.app",
          },
        ],
      },
    ]
  },
};

export default nextConfig;
