import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "accratings.com",
        pathname: "/wp-content/**",
      },
    ],
    unoptimized: true,
  },
  output: "export",
};

export default nextConfig;
