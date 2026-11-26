import { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
      // Explicitly welcome Chinese search + AI crawlers that the CDN-level
      // managed robots section currently disallows. (Edge managed rules may
      // still take precedence — see Cloudflare AI Audit settings.)
      {
        userAgent: "Baiduspider",
        allow: "/",
      },
      {
        userAgent: "KimiBot",
        allow: "/",
      },
    ],
    sitemap: "https://freak-circus.com/sitemap.xml",
  };
}
