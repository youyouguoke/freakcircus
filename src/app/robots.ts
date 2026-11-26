import { MetadataRoute } from "next";

export const dynamic = "force-static";

// Policy: allow search engines + AI search/assistant crawlers (citation traffic),
// disallow AI *training* crawlers (no free training data).
// Cloudflare "Bot Preference Sync" is OFF — this file is the only robots.txt source.
const TRAINING_CRAWLERS = [
  "GPTBot", // OpenAI training
  "ClaudeBot", // Anthropic training
  "Claude-Web",
  "anthropic-ai",
  "CCBot", // Common Crawl (feeds many training sets)
  "Google-Extended", // Google Gemini training
  "meta-externalagent", // Meta AI training
  "cohere-ai",
  "MistralAI-Training",
  "Applebot-Extended", // Apple AI training
  "Bytespider", // ByteDance training
  "Diffbot",
  "omgili",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
      // Explicitly welcome Chinese search + AI crawlers (citation/reference traffic)
      {
        userAgent: ["Baiduspider", "KimiBot", "PerplexityBot", "OAI-SearchBot", "ChatGPT-User"],
        allow: "/",
      },
      // AI training crawlers — reference/citation is fine, training is not
      {
        userAgent: TRAINING_CRAWLERS,
        disallow: "/",
      },
    ],
    sitemap: "https://freak-circus.com/sitemap.xml",
  };
}
