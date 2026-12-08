import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: { formats: ['image/avif', 'image/webp'] },
  async redirects() {
    // URLs used by the previous site.
    return [
      { source: '/safety', destination: '/about', permanent: true },
      { source: '/careers', destination: '/drivers', permanent: true },
    ]
  },
}

export default nextConfig
