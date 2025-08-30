/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'https://api-4jovr11qd-bhzbgold-2840s-projects.vercel.app/api/:path*',
      },
    ];
  },
}

module.exports = nextConfig 