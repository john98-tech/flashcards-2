/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    agentUpgrade: 'security',
    serverActions: {
      bodySizeLimit: '12mb',
      allowedOrigins: ['*.app.github.dev', '*.preview.app.github.dev'],
    },
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
