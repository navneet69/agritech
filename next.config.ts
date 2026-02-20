import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // TypeScript errors ignore karo
  typescript: {
    ignoreBuildErrors: true,
  },
  // ESLint errors ignore karo
};

export default nextConfig;
