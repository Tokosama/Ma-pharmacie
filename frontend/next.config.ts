import type { NextConfig } from "next";

// Une seule configuration : un « module.exports » en plus remplacerait celle-ci
// (et désactiverait le React Compiler sans prévenir)
const nextConfig: NextConfig = {
  reactCompiler: true,
  allowedDevOrigins: ["192.168.100.8"],
};

export default nextConfig;
