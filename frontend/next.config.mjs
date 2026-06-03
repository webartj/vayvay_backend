/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,

  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 60,
    domains: [],
  },

  // ✅ Source maps band (RAM saver)
  productionBrowserSourceMaps: false,

  // ✅ ESLint build time band
  eslint: {
    ignoreDuringBuilds: true,
  },


  // ✅ Low RAM optimization
  experimental: {
     serverActions: {
      bodySizeLimit: '5mb'
    },
    optimizePackageImports: [
      '@mui/material',
      '@mui/icons-material',
      '@mui/x-date-pickers'
    ]
  },

 

  webpack(config) {
    config.cache = false

    config.resolve.fallback = {
      fs: false,
      net: false,
      tls: false,
    }

    return config
  },
}

export default nextConfig

