import Image from "next/image"
import Link from "next/link"
import type { CSSProperties } from "react"
import { siteConfig, type SiteQuote } from "@/lib/siteConfig"

export function LicenseLine({ locale = "en" }: { locale?: "en" | "es" }) {
  const label = locale === "es"
    ? `Licencia en Texas, NPN ${siteConfig.npn}`
    : `Licensed in Texas, NPN ${siteConfig.npn}`
  return (
    <p className="agency-license">
      <Link href="/licenses">{label}</Link>
    </p>
  )
}

export function BookingLink({ label, className, style }: { label: string; className?: string; style?: CSSProperties }) {
  if (!siteConfig.bookingUrl) return null
  return (
    <a className={className ?? "agency-text-link"} style={style} href={siteConfig.bookingUrl}>
      {label}
    </a>
  )
}

export function GoogleProfileLink({ label }: { label: string }) {
  if (!siteConfig.googleBusinessProfileUrl) return null
  return (
    <a className="agency-text-link" href={siteConfig.googleBusinessProfileUrl} rel="noopener noreferrer">
      {label}
    </a>
  )
}

export function ReviewList({
  items,
  title,
  intro,
}: {
  items: SiteQuote[]
  title: string
  intro?: string
}) {
  if (!items.length) return null
  return (
    <section className="agency-section agency-wrap" aria-labelledby="review-heading">
      <h2 id="review-heading">{title}</h2>
      {intro ? <p>{intro}</p> : null}
      <div className="agency-reviews">
        {items.map((item) => (
          <blockquote key={`${item.name}-${item.quote.slice(0, 24)}`}>
            <p>“{item.quote}”</p>
            <footer>
              {item.name}
              {item.detail ? ` · ${item.detail}` : ""}
            </footer>
          </blockquote>
        ))}
      </div>
    </section>
  )
}

export function BrokerBio({ locale = "en" }: { locale?: "en" | "es" }) {
  const text = locale === "es"
    ? "Soy Pio Carrillo. Como esposo y padre, entiendo que proteger a su familia empieza por comprender lo que necesita. Comparo coberturas de varias aseguradoras, explico las diferencias y buscamos una opción que se ajuste a su presupuesto."
    : "I’m Pio Carrillo. As a husband and father, I understand why protecting your family starts with understanding their needs. I compare coverage from multiple insurance companies, explain the tradeoffs, and look for an approach that fits your budget."
  return (
    <div className="agency-bio">
      <Image src="/headshot.png" alt="Pio Carrillo" width={84} height={84} className="agency-bio-photo" />
      <p>{text}</p>
    </div>
  )
}

export function LocalBusinessJsonLd() {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": ["InsuranceAgency", "LocalBusiness"],
    name: siteConfig.name,
    url: siteConfig.url,
    telephone: "+1-210-870-5200",
    email: siteConfig.email,
    image: `${siteConfig.url}/logo.png`,
    areaServed: [
      { "@type": "City", name: "San Antonio" },
      { "@type": "State", name: "Texas" },
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "San Antonio",
      addressRegion: "TX",
      addressCountry: "US",
    },
    identifier: {
      "@type": "PropertyValue",
      propertyID: "NPN",
      name: "National Producer Number",
      value: siteConfig.npn,
    },
  }
  if (siteConfig.googleBusinessProfileUrl) {
    data.sameAs = [siteConfig.googleBusinessProfileUrl]
  }
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  )
}
