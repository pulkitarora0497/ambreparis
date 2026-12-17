import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 640, 768, 1024, 1280, 1536],
    imageSizes: [64, 96, 128, 256, 384, 512],
  },
  async redirects() {
    return [
      { source: "/homepage", destination: "/", permanent: true },
      { source: "/perfumes", destination: "/collections/perfumes", permanent: true },
      { source: "/shirts", destination: "/collections/shirts", permanent: true },
      { source: "/wallets", destination: "/collections/wallets", permanent: true },
      { source: "/women-bags", destination: "/collections/women-bags", permanent: true },
      { source: "/warranty", destination: "/our-story#warranty", permanent: true },
      { source: "/Millionaire", destination: "/products/millionaire-extrait-de-parfum", permanent: true },
      { source: "/millionaire", destination: "/products/millionaire-extrait-de-parfum", permanent: true },
      { source: "/sweetheart", destination: "/products/sweetheart-extrait-de-parfum", permanent: true },
      { source: "/Sweetheart", destination: "/products/sweetheart-extrait-de-parfum", permanent: true },
      { source: "/summeroud", destination: "/products/summer-oud-extrait-de-parfum", permanent: true },
      { source: "/SummerOud", destination: "/products/summer-oud-extrait-de-parfum", permanent: true },
      { source: "/summer-oud", destination: "/products/summer-oud-extrait-de-parfum", permanent: true },
    ];
  },
};

export default nextConfig;
