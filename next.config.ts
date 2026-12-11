import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  productionBrowserSourceMaps: false,
  // Type-checking is run locally via `pnpm typecheck` so low-RAM shared hosting builds stay fast
  typescript: {
    ignoreBuildErrors: true,
  },
  experimental: {
    // Low-RAM shared hosting optimizations for Hostinger Node.js 20.x
    cpus: 2,
    webpackMemoryOptimizations: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  sassOptions: {
    silenceDeprecations: ["legacy-js-api"],
  },
};

export default nextConfig;
