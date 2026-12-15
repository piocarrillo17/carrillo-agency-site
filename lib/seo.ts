import type { Metadata } from "next"
import { siteConfig } from "@/lib/siteConfig"

type Locale = "en" | "es"

export function pageMetadata({
  title,
  description,
  path,
  locale = "en",
  noIndex = false,
  languages,
}: {
  title: string
  description: string
  path: string
  locale?: Locale
  noIndex?: boolean
  languages?: Record<string, string>
}): Metadata {
  const url = new URL(path, siteConfig.url).toString()
  const image = {
    url: "/opengraph-image",
    width: 1200,
    height: 630,
    alt: "The Carrillo Agency — life insurance for your family and your future",
  }
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: path,
      languages,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      locale: locale === "es" ? "es_US" : "en_US",
      type: "website",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.url],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  }
}

export const hreflang = {
  home: { en: "/", es: "/es", "x-default": "/" },
  mortgage: {
    en: "/coverage/mortgage-protection",
    es: "/es/coverage/mortgage-protection",
    "x-default": "/coverage/mortgage-protection",
  },
  quote: { en: "/quote", es: "/es/quote", "x-default": "/quote" },
}
