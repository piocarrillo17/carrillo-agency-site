"use client"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"

const enLinks = [
  { href: "/", label: "Home" },
  { href: "/learn", label: "Learning Center" },
  { href: "/retirement", label: "Retirement" },
  { href: "/join", label: "Work With Us" },
  { href: "/login", label: "Agent Login" },
]
const esLinks = [
  { href: "/es", label: "Inicio" },
  { href: "/learn", label: "Guías" },
  { href: "/retirement", label: "Jubilación" },
  { href: "/join", label: "Trabaje con nosotros" },
  { href: "/login", label: "Agentes" },
]

const pairs: [string, string][] = [
  ["/", "/es"],
  ["/quote", "/es/quote"],
  ["/coverage/mortgage-protection", "/es/coverage/mortgage-protection"],
]

function isSpanish(pathname: string) {
  return pathname === "/es" || pathname.startsWith("/es/")
}

function languageTarget(pathname: string, toSpanish: boolean) {
  for (const [en, es] of pairs) {
    if (pathname === en || pathname === es) return toSpanish ? es : en
  }
  return toSpanish ? "/es" : "/"
}

export default function Nav() {
  const pathname = usePathname()
  const es = isSpanish(pathname)
  const links = es ? esLinks : enLinks
  const quoteHref = es ? "/es/quote" : "/quote"
  const quoteLabel = es ? "Cotización" : "Let’s talk ↗"
  const homeHref = es ? "/es" : "/"
  return (
    <nav aria-label={es ? "Navegación principal" : "Main navigation"} className="agency-nav">
      <a href="#main-content" className="sr-only focus:not-sr-only">Skip to content</a>
      <div className="agency-nav-inner">
        <Link href={homeHref} className="agency-nav-brand">
          <Image src="/logo.png" alt="The Carrillo Agency" width={56} height={65} />
          <span>THE CARRILLO<br />AGENCY</span>
        </Link>
        <div className="agency-nav-links">
          {links.map((link) => (
            <Link key={link.href} href={link.href} aria-current={pathname === link.href ? "page" : undefined}>{link.label}</Link>
          ))}
          <LanguageToggle pathname={pathname} />
          <Link href={quoteHref} className="agency-nav-contact">{quoteLabel}</Link>
        </div>
        <details className="agency-mobile-menu" key={pathname}>
          <summary aria-label={es ? "Abrir el menú" : "Open navigation menu"}>Menu ☰</summary>
          <div>
            {links.map((link) => (
              <Link key={link.href} href={link.href} aria-current={pathname === link.href ? "page" : undefined}>{link.label}</Link>
            ))}
            <LanguageToggle pathname={pathname} />
            <Link href={quoteHref} className="agency-nav-contact">{quoteLabel}</Link>
          </div>
        </details>
      </div>
    </nav>
  )
}

function LanguageToggle({ pathname }: { pathname: string }) {
  const es = isSpanish(pathname)
  return (
    <span className="agency-lang" aria-label={es ? "Idioma" : "Language"}>
      <Link href={languageTarget(pathname, false)} hrefLang="en" lang="en" aria-current={!es ? "true" : undefined}>EN</Link>
      <Link href={languageTarget(pathname, true)} hrefLang="es" lang="es" aria-current={es ? "true" : undefined}>ES</Link>
    </span>
  )
}
