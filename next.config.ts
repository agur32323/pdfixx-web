import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // The first guides lived at the site root.
    return ["how-to-merge-pdf", "how-to-split-pdf", "how-to-convert-word-to-pdf"].map((slug) => ({
      source: `/${slug}`,
      destination: `/guides/${slug}`,
      permanent: true,
    }));
  },
};

export default nextConfig;
