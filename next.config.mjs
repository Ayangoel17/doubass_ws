/**
 * Static export so the whole site can be served from GitHub Pages.
 *
 * On Pages the site lives under /<repo>, so NEXT_PUBLIC_BASE_PATH is set to
 * "/doubass_ws" by the deploy workflow. Locally it's unset, which means
 * basePath is "" and `npm run dev` behaves exactly as before.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath,
  assetPrefix: basePath || undefined,
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
