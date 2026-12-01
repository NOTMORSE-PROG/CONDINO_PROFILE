import type { MetadataRoute } from "next"

const baseUrl = "https://condino-profile.vercel.app"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        // Give standard search crawlers full access.
        userAgent: "*",
        allow: "/",
      },
      {
        // Allow AI assistants and answer engines to find and cite this portfolio.
        userAgent: [
          "GPTBot",
          "ChatGPT-User",
          "OAI-SearchBot",
          "ClaudeBot",
          "Claude-Web",
          "anthropic-ai",
          "PerplexityBot",
          "Perplexity-User",
          "Google-Extended",
          "GoogleOther",
          "Applebot-Extended",
          "Bytespider",
          "CCBot",
          "Amazonbot",
          "meta-externalagent",
        ],
        allow: "/",
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  }
}
