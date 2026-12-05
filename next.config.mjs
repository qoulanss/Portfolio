/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true, // Memastikan gambar lokal & placeholder selalu tampil mulus di Vercel tanpa kendala optimasi ekstensi
  },
};

export default nextConfig;