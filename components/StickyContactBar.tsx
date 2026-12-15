"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { siteConfig } from "@/lib/siteConfig"

export default function StickyContactBar() {
  const pathname = usePathname()
  const es = pathname === "/es" || pathname.startsWith("/es/")
  return (
    <nav className="agency-sticky-bar" aria-label={es ? "Contacto rápido" : "Quick contact"}>
      <a href={`tel:${siteConfig.phoneTel}`}>{es ? "Llamar" : "Call"}</a>
      <a href={`sms:${siteConfig.phoneTel}`}>{es ? "Texto" : "Text"}</a>
      <Link className="agency-sticky-primary" href={es ? "/es/quote" : "/quote"}>
        {es ? "Cotización" : "Get a quote"}
      </Link>
    </nav>
  )
}
