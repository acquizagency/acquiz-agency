// En-têtes de sécurité envoyés avec toutes les pages.
// La CSP se limite à des règles qui ne filtrent pas les scripts, pour ne pas bloquer GTM / Google Ads.
const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value: "frame-ancestors 'none'; base-uri 'self'; object-src 'none'; form-action 'self'; upgrade-insecure-requests",
  },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), usb=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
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
