/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'erfekcjldopoygyimezu.supabase.co',
        port: '',
        pathname: "/storage/v1/object/public/cabin-images/**",
      },
    ],
  },
  // output:"export "
};

export default nextConfig;
