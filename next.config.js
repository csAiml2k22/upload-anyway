
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  api: {
    bodyParser: false, // we use formidable for multipart
    responseLimit: '200mb',
  },
  images: {
    unoptimized: true
  }
}
module.exports = nextConfig
