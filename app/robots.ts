import type { MetadataRoute } from "next"
import { siteConfig } from "@/lib/siteConfig"
import { PRIVATE_PREFIXES } from "@/lib/privateRoutes"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: PRIVATE_PREFIXES,
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  }
}
