import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
  async redirects() {
    return [
      // Old project detail URLs now live in the Workspace.
      // The slug pattern excludes dots so screenshots like /projects/repforge.png keep working.
      { source: "/projects/:slug([a-z0-9-]+)", destination: "/workspace/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
