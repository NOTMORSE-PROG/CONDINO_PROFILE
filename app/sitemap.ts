import type { MetadataRoute } from "next"
import { projects } from "@/lib/data/projects"

const baseUrl = "https://condino-profile.vercel.app"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${baseUrl}/byte-quest`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    { url: `${baseUrl}/work`, priority: 0.8 },
    ...projects.map(({ slug }) => ({ url: `${baseUrl}/work/${slug}`, priority: 0.6 })),
  ]
}
