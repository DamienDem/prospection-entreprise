import type { NextConfig } from "next";

// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig: NextConfig = {
  env: {
    INSEE_API_KEY: process.env.INSEE_API_KEY,
  },
};

export default nextConfig;
