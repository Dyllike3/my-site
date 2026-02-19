import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: false,

  // static export for Cloudflare Pages
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
