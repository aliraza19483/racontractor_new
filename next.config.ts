import type { NextConfig } from "next";

const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://googleads.g.doubleclick.net https://challenges.cloudflare.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://*.googleusercontent.com https://maps.googleapis.com https://www.googletagmanager.com https://www.google.com https://googleads.g.doubleclick.net",
  "font-src 'self' data:",
  "connect-src 'self' https://www.google-analytics.com https://www.googletagmanager.com https://googleads.g.doubleclick.net https://challenges.cloudflare.com https://places.googleapis.com",
  "frame-src https://challenges.cloudflare.com https://www.googletagmanager.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  // Always use HTTPS for one year after the first visit
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
  // Stop browsers guessing file types
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Stop other sites from putting ours inside a frame (clickjacking)
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        source: "/comerical%20project/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
  async redirects() {
    const legacy = [
      { source: "/home", destination: "/", permanent: true },
      { source: "/services/luxury-interior-design-hyderabad", destination: "/services/home-interior-design-hyderabad", permanent: true },
    ];
    const projects = ["moldtech-technologies", "moldtech-packaging", "prithuvi-toyota-showroom", "deloitte-delhi"].map((slug) => ({
      source: `/projects/${slug}`,
      destination: "/projects",
      permanent: true,
    }));
    // SEO keyword URLs → area landing pages (301 permanent)
    const seoKeywordRedirects = [
      { source: "/false-ceiling-hyderabad",                         destination: "/areas",                              permanent: true },
      { source: "/false-ceiling-contractors-hyderabad",             destination: "/areas",                              permanent: true },
      { source: "/false-ceiling-contractors-jubilee-hills",         destination: "/areas/jubilee-hills-hyderabad",      permanent: true },
      { source: "/false-ceiling-jubilee-hills",                     destination: "/areas/jubilee-hills-hyderabad",      permanent: true },
      { source: "/false-ceiling-services-gachibowli",               destination: "/areas/gachibowli-hyderabad",         permanent: true },
      { source: "/false-ceiling-gachibowli",                        destination: "/areas/gachibowli-hyderabad",         permanent: true },
      { source: "/interior-contractors-banjara-hills",              destination: "/areas/banjara-hills-hyderabad",      permanent: true },
      { source: "/false-ceiling-banjara-hills",                     destination: "/areas/banjara-hills-hyderabad",      permanent: true },
      { source: "/luxury-home-renovation-madhapur",                 destination: "/areas/madhapur-hyderabad",           permanent: true },
      { source: "/false-ceiling-madhapur",                          destination: "/areas/madhapur-hyderabad",           permanent: true },
      { source: "/civil-interior-contractors-kondapur",             destination: "/areas/kondapur-hyderabad",           permanent: true },
      { source: "/false-ceiling-kondapur",                          destination: "/areas/kondapur-hyderabad",           permanent: true },
      { source: "/false-ceiling-secunderabad",                      destination: "/areas/secunderabad-hyderabad",       permanent: true },
      { source: "/false-ceiling-miyapur",                           destination: "/areas/miyapur-hyderabad",            permanent: true },
      { source: "/false-ceiling-kompally",                          destination: "/areas/kompally-hyderabad",           permanent: true },
      { source: "/false-ceiling-film-nagar",                        destination: "/areas/film-nagar-hyderabad",         permanent: true },
      { source: "/false-ceiling-kukatpally",                        destination: "/areas/kukatpally-hyderabad",         permanent: true },
    ];
    return [...legacy, ...projects, ...seoKeywordRedirects];
  },
  allowedDevOrigins: ["10.111.112.230"],
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.googleusercontent.com",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
      {
        protocol: "https",
        hostname: "maps.googleapis.com",
      },
    ],
  },
}

export default nextConfig;
