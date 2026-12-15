import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "drive.google.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/market-updates/traverse-mountain",
        destination: "/realestate/market-report/traverse-mountain",
        permanent: true,
      },
      // v0.7.6: short link to the All About You form.
      { source: "/about-you", destination: "/welcome#all-about-you", permanent: false },
      // v0.7.3: old placeholder slug → the real Tooele City report.
      { source: "/realestate/market-report/tooele", destination: "/realestate/market-report/tooele-city", permanent: true },
      { source: "/realestate/market-report/tooele/:rest*", destination: "/realestate/market-report/tooele-city/:rest*", permanent: true },
      // v0.6: every alternate host 301s to the canonical localwithlance.com
      // (backup for the Vercel domain-level redirect).
      ...["homesbylance.com", "www.homesbylance.com", "www.localwithlance.com", "homesbylance.vercel.app"].map((host) => ({
        source: "/:path*",
        has: [{ type: "host" as const, value: host }],
        destination: "https://localwithlance.com/:path*",
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
