import type { MetadataRoute } from "next"
import { siteConfig } from "@/lib/siteConfig"

const paths = [
  "/",
  "/learn",
  "/retirement",
  "/join",
  "/quote",
  "/coverage/mortgage-protection",
  "/coverage/life-insurance",
  "/coverage/final-expense",
  "/coverage/debt-free-life",
  "/privacy",
  "/legal",
  "/licenses",
  "/es",
  "/es/quote",
  "/es/coverage/mortgage-protection",
]

const languagePairs: Record<string, { en: string; es: string }> = {
  "/": { en: "/", es: "/es" },
  "/es": { en: "/", es: "/es" },
  "/quote": { en: "/quote", es: "/es/quote" },
  "/es/quote": { en: "/quote", es: "/es/quote" },
  "/coverage/mortgage-protection": { en: "/coverage/mortgage-protection", es: "/es/coverage/mortgage-protection" },
  "/es/coverage/mortgage-protection": { en: "/coverage/mortgage-protection", es: "/es/coverage/mortgage-protection" },
}

function absolute(path: string) {
  return new URL(path, siteConfig.url).toString()
}

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-15")
  return paths.map((path) => {
    const pair = languagePairs[path]
    return {
      url: absolute(path),
      lastModified,
      changeFrequency: path === "/" || path === "/es" ? "weekly" : "monthly",
      priority: path === "/" ? 1 : 0.7,
      alternates: pair
        ? { languages: { en: absolute(pair.en), es: absolute(pair.es), "x-default": absolute(pair.en) } }
        : undefined,
    }
  })
}
