import type { NextConfig } from "next";

const isDevelopment = process.env.NODE_ENV === "development";

// Pages are static, so inline scripts (Next.js bootstrap, JSON-LD) cannot carry
// a per-request nonce. The site renders no user input. `mailto:` is for the
// contact form.
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDevelopment ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self'${isDevelopment ? " ws:" : ""}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' mailto:",
  "frame-ancestors 'none'",
].join("; ");

// Files in public/ are served by Cloudflare directly: see public/_headers.
const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
  async redirects() {
    return [
      {
        // Renamed project page. 301 rather than the `permanent: true` default (308).
        source: "/projects/mq-navigation",
        destination: "/projects/campus-navigation",
        statusCode: 301,
      },
      {
        source: "/projects/cifar-10-image-classification",
        destination: "/projects/visionbench",
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
