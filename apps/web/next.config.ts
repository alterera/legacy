import type { NextConfig } from "next";
import bundleAnalyzer from "@next/bundle-analyzer";

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
});

// Allow next/image to optimise files served from the R2 bucket's public URL.
const mediaHost = (() => {
  try {
    return process.env.NEXT_PUBLIC_MEDIA_BASE_URL
      ? new URL(process.env.NEXT_PUBLIC_MEDIA_BASE_URL).hostname
      : null;
  } catch {
    return null;
  }
})();

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "cdn.sanity.io" },
      { protocol: "https", hostname: "*.r2.dev" },
      ...(mediaHost ? [{ protocol: "https" as const, hostname: mediaHost }] : []),
      { hostname: "www.facebook.com" },
    ],
  },
  async redirects() {
    return [
      // Portfolio became Case studies
      { source: "/portfolio", destination: "/case-studies", permanent: true },
      { source: "/portfolio/:slug", destination: "/case-studies/:slug", permanent: true },
    ];
  },
  experimental: {
    optimizePackageImports: ["lucide-react", "react-icons"],
  },
};

export default withBundleAnalyzer(nextConfig);
