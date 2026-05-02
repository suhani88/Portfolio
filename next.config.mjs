import path from "node:path"
import { fileURLToPath } from "node:url"

const __dirname = path.dirname(fileURLToPath(import.meta.url))

/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    root: __dirname,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Allow the v0 preview iframe (which is served from a *.vusercontent.net subdomain)
  // to access Next.js dev resources like HMR. Without this, the preview can appear blank.
  allowedDevOrigins: ["*.vusercontent.net"],
}

export default nextConfig
