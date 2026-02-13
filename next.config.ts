import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* This is the crucial part */
  serverExternalPackages: ["pdf-parse"],
};

export default nextConfig;
