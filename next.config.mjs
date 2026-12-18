/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  async redirects() {
    return [
      { source: '/agent', destination: '/playground#agent', permanent: false },
      { source: '/mcp', destination: '/playground#mcp', permanent: false },
    ];
  },
  async headers() {
    return [
      {
        source: '/mvp-timeline',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
    ];
  },
};

export default nextConfig;
