/** @type {import('next').NextConfig} */
const nextConfig = {
  // The bag is a drawer now; keep old links to the former cart page working.
  async redirects() {
    return [{ source: '/cart', destination: '/shop', permanent: false }];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com', // আনস্প্ল্যাশ ইমেজের জন্য
      },
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com', // ক্লাউডিনারি ইমেজের জন্য (ভবিষ্যতে লাগবে)
      },
    ],
  },
};

export default nextConfig;