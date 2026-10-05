import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  async redirects() {
    return [
      { source: "/countries", destination: "/regions", permanent: true },
      { source: "/countries/:slug", destination: "/regions/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
