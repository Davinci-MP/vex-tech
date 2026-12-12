import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Tự host (không còn Vercel): www.vextech.vn chuyển vĩnh viễn (308) về tên miền chính.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.vextech.vn" }],
        destination: "https://vextech.vn/:path*",
        permanent: true,
      },
    ];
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
