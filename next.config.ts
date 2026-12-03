import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    // Profile photo is served straight from GitHub.
    remotePatterns: [{ protocol: 'https', hostname: 'avatars.githubusercontent.com' }],
  },
  experimental: {
    scrollRestoration: true,
  },
  headers: async () => [
    {
      source: '/(.*)',
      headers: [
        { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'X-XSS-Protection', value: '1; mode=block' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
      ],
    },
    {
      source: '/sw.js',
      headers: [{ key: 'Cache-Control', value: 'public, max-age=0, must-revalidate' }],
    },
  ],
  redirects: async () => [
    { source: '/resume', destination: '/cv/Vishal-Resume.pdf', permanent: true },
    // Pages removed in the redesign — send old links somewhere useful.
    { source: '/contact-me', destination: '/contact', permanent: true },
    { source: '/blogs', destination: '/blog', permanent: true },
    { source: '/skills', destination: '/about#skills', permanent: false },
    { source: '/open-source', destination: '/projects', permanent: false },
    { source: '/:page(engineering-lab|system-design|system|activity)', destination: '/', permanent: false },
  ],
}

export default nextConfig
