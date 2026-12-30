import type { NextConfig } from "next";

const config: NextConfig = {
  agentRules: false,
  devIndicators: false,
  experimental: {
    agentUpgrade: false,
  },
  skipProxyUrlNormalize: true,
  poweredByHeader: false,
};

export default config;
