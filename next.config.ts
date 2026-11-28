import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A lockfile in the parent folder makes Next pick the wrong root, so Tailwind fails to resolve.
  turbopack: { root: __dirname },
};

export default nextConfig;
