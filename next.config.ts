import type { NextConfig } from "next";

const contentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'self'",
  "form-action 'self' https://api.web3forms.com",
  "script-src 'self' 'unsafe-inline' https://va.vercel-scripts.com https://js.hcaptcha.com https://*.hcaptcha.com https://vercel.live",
  "style-src 'self' 'unsafe-inline' https://hcaptcha.com https://*.hcaptcha.com",
  "img-src 'self' data: blob: https://images.unsplash.com https://*.wistia.com https://*.wistia.net https://hcaptcha.com https://*.hcaptcha.com",
  "font-src 'self' data:",
  "connect-src 'self' https://*.supabase.co wss://*.supabase.co https://api.web3forms.com https://va.vercel-scripts.com https://vitals.vercel-insights.com https://hcaptcha.com https://*.hcaptcha.com https://*.wistia.com https://*.wistia.net https://vercel.live",
  "frame-src 'self' https://fast.wistia.com https://fast.wistia.net https://*.wistia.com https://*.wistia.net https://hcaptcha.com https://*.hcaptcha.com https://vercel.live",
  "media-src 'self' blob: https://*.wistia.com https://*.wistia.net",
  "worker-src 'self' blob:",
  "upgrade-insecure-requests",
].join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Content-Security-Policy", value: contentSecurityPolicy },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
      ],
    }];
  },
};

export default nextConfig;
