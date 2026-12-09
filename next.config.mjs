/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  async redirects() {
    return [
      { source: '/agent', destination: '/playground#agent', permanent: false },
      { source: '/mcp', destination: '/playground#mcp', permanent: false },
    ];
  },
};

export default nextConfig;
