import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  async redirects() {
    return [
      {
        source: "/szkolenie",
        destination: "/lokalizacje/wlochy/livigno",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
