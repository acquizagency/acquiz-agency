/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  // Les clics publicitaires qui arrivent sur "/" continuent d'atterrir sur la landing.
  async redirects() {
    return ["gclid", "gbraid", "wbraid", "fbclid", "ttclid", "utm_source"].map((key) => ({
      source: "/",
      has: [{ type: "query", key }],
      destination: "/lp",
      permanent: false,
    }));
  },
};

export default nextConfig;
