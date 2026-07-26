import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // basePath: "/novin",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
