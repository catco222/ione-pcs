import type { NextConfig } from "next";

const immutableYear = [
  {
    key: "Cache-Control",
    value: "public, max-age=31536000, immutable",
  },
] as const;

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: "/gaming-pcs", destination: "/", permanent: false }];
  },
  async headers() {
    return [
      { source: "/photos/:path*", headers: [...immutableYear] },
      { source: "/services/:path*", headers: [...immutableYear] },
      { source: "/hero-corsair-vengeance.webp", headers: [...immutableYear] },
    ];
  },
  // Prefer static HTML at the CDN edge; language is client-hydrated.
  cacheComponents: true,
  partialPrefetching: true,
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
