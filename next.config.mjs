/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export", // emits a static site into ./out
  images: { unoptimized: true }, // no image-optimization server on a static export
  reactStrictMode: true,
};
export default nextConfig;
