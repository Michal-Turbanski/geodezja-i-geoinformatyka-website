import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static build (`out/`), ready for any static host.
  // Cache Components and Partial Prefetching are not supported with static exports.
  output: "export",
  trailingSlash: true,
  images: {
    // The default image loader needs a server; images in `public/` are already optimized.
    unoptimized: true,
  },
  experimental: {
    agentFeedback: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
