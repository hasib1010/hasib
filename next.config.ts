import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/agent/answers/can-i-hire-hasib-on-fiverr",
        destination: "/agent/answers/how-do-i-start-a-project-with-hasib",
        permanent: true,
      },
      {
        source: "/agent/answers/can-i-hire-hasib-on-upwork",
        destination: "/agent/answers/can-i-hire-hasib-directly",
        permanent: true,
      },
      {
        source: "/agent/answers/can-i-hire-hasib-on-toptal",
        destination: "/agent/answers/where-can-i-read-hasibs-background",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/llms.txt",
        headers: [{ key: "Content-Type", value: "text/plain; charset=utf-8" }],
      },
    ];
  },
  images: {
    // Portfolio artwork is already sized and compressed for the web. Serving it
    // directly also keeps local Vinext previews independent of Cloudflare's
    // production-only ASSETS and IMAGES bindings.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "images.pexels.com",
      },
      {
        protocol: "https",
        hostname: "*.public.blob.vercel-storage.com",
      },
      {
        protocol: "https",
        hostname: "**.public.blob.vercel-storage.com",
      },
    ],
  },
};

export default nextConfig;
