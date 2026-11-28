/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.supabase.co',
        pathname: '/storage/v1/object/public/**',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/admin',
        destination: '/masilgom-manage',
        permanent: true,
      },
      {
        source: '/admin/dashboard/:path*',
        destination: '/masilgom-manage/dashboard/:path*',
        permanent: true,
      },
    ]
  },
};

export default nextConfig;
