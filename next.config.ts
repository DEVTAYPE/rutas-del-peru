import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Sitio estático: `next build` genera `out/`
  output: "export",
  // Sin optimizador de Next en export: las imágenes se optimizan con scripts/optimize-images.mjs
  images: { unoptimized: true },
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
