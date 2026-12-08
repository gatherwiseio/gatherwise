import type { NextConfig } from "next";

const APP = "https://app.gatherwise.io";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "5e364458276059f98e6f71fb28ad5255.cdn.bubble.io",
      },
    ],
  },
  // 301s for paths that used to live on the root domain (Bubble app) and now
  // answer on the app subdomain. Query strings are forwarded automatically.
  async redirects() {
    return [
      // /docs is served here now (app/docs, content pulled from Bubble). The
      // one article Bubble has no slug for keeps its old id URL as a redirect.
      {
        source: "/docs/1795535642578x305501544187332350",
        destination: "/docs/events-list-and-calendar-views",
        statusCode: 301,
      },
      { source: "/legal", destination: `${APP}/legal`, statusCode: 301 },
      { source: "/privacypolicy", destination: `${APP}/privacypolicy`, statusCode: 301 },
      // per-event pages moved to the app subdomain; preserve id + nested paths
      { source: "/event-details/:path*", destination: `${APP}/event-details/:path*`, statusCode: 301 },
      // invoice pages moved to the app subdomain; preserve id + nested paths
      { source: "/invoice/:path*", destination: `${APP}/invoice/:path*`, statusCode: 301 },
      // document pages moved to the app subdomain; preserve id + nested paths
      { source: "/document/:path*", destination: `${APP}/document/:path*`, statusCode: 301 },
      // event pages moved to the app subdomain; preserve id + nested paths
      { source: "/event/:path*", destination: `${APP}/event/:path*`, statusCode: 301 },
      // remaining app areas moved to the app subdomain; preserve nested paths + query
      { source: "/dashboard/:path*", destination: `${APP}/dashboard/:path*`, statusCode: 301 },
      { source: "/account/:path*", destination: `${APP}/account/:path*`, statusCode: 301 },
      { source: "/login/:path*", destination: `${APP}/login/:path*`, statusCode: 301 },
      { source: "/proposal/:path*", destination: `${APP}/proposal/:path*`, statusCode: 301 },
      { source: "/proposal-builder/:path*", destination: `${APP}/proposal-builder/:path*`, statusCode: 301 },
      { source: "/form/:path*", destination: `${APP}/form/:path*`, statusCode: 301 },
      { source: "/reset_pw/:path*", destination: `${APP}/reset_pw/:path*`, statusCode: 301 },
      { source: "/pdf-page/:path*", destination: `${APP}/pdf-page/:path*`, statusCode: 301 },
    ];
  },
  // Static ad landing pages (noindex) live in public/lp/<name>/index.html.
  // Next only serves public files by exact path, so map the clean URLs here.
  // Being in public/ (not app/) also keeps them out of app/sitemap.ts.
  async rewrites() {
    return {
      beforeFiles: [
        // Zoom webhook endpoint: proxy (not redirect) to the Bubble extension.
        // Pinned to deployment 6f92c76 on purpose; don't switch to "latest".
        {
          source: "/zoom/webhook",
          destination:
            "https://eventplanner-38386.buildprintusercontent.com/zoom-webhooks/6f92c76/live/api/zoom/webhook",
        },
      ],
      afterFiles: [
        { source: "/lp/switch", destination: "/lp/switch/index.html" },
        { source: "/lp/sales", destination: "/lp/sales/index.html" },
      ],
      fallback: [],
    };
  },
};

export default nextConfig;
