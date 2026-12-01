import type { NextConfig } from "next";

// Static export: the build is plain HTML/CSS/JS in out/, no server, no database.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true }, // images are pre-sized WebP in public/
  // CSS in a <style> tag instead of a render-blocking <link>: one round trip less before the first paint on
  // mobile networks (measured 2026-12-02, Lighthouse devtools throttling). Tailwind keeps it small.
  experimental: { inlineCss: true },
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
