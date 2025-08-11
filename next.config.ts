import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // allowing images from any domain
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
};

export default nextConfig;
