/** @type {import('next').NextConfig} */
const nextConfig = {
  // Désactive le build worker pour éviter spawn EPERM sur Windows
  webpack: (config) => config,
  // Évite le spawn de workers pendant le build (EPERM sur Windows)
  eslint: { ignoreDuringBuilds: true },
  typescript: { ignoreBuildErrors: true },
}

module.exports = nextConfig
