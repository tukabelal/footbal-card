/** @type {import('next').NextConfig} */
const repo = "footbal-card";
const isProd = process.env.NODE_ENV === "production";
// On GitHub Pages the site lives under /footbal-card, so the built files need
// that prefix. In development it stays at the root.
const basePath = isProd ? `/${repo}` : "";

const nextConfig = {
  reactStrictMode: true,
  // A static export, so the cards can be served from GitHub Pages.
  output: "export",
  basePath,
  assetPrefix: basePath || undefined,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: { unoptimized: true },
};

export default nextConfig;
