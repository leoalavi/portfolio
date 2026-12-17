import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        // Renamed project page. 301 rather than the `permanent: true` default (308).
        source: "/projects/mq-navigation",
        destination: "/projects/campus-navigation",
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
