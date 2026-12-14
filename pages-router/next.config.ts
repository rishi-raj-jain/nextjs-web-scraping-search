import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    // This app sits inside the App Router example's repo, so pin the root to this folder.
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
