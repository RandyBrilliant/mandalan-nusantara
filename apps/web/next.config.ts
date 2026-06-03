import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ['@mandalan/game-rules', '@mandalan/shared', '@mandalan/ui'],
};

export default nextConfig;
