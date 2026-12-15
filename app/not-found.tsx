import type { Metadata } from "next"
import Link from "next/link"
import Nav from "@/components/Nav"
import Footer from "@/components/Footer"
import StickyContactBar from "@/components/StickyContactBar"
import { pageMetadata } from "@/lib/seo"
import "./(public)/refresh.css"

export const metadata: Metadata = pageMetadata({
  title: "Page not found | The Carrillo Agency",
  description: "That page is not on The Carrillo Agency site. Call Pio Carrillo or request a quote.",
  path: "/404",
  noIndex: true,
})

export default function NotFound() {
  return (
    <div className="public-refresh min-h-screen" style={{ background: "#fbfaf6", color: "#12273a", fontFamily: "var(--font-montserrat), Arial, sans-serif" }}>
      <Nav />
      <main id="main-content" className="agency-section agency-wrap" style={{ minHeight: "60vh" }}>
        <p className="agency-eyebrow">THE CARRILLO AGENCY</p>
        <h1>We can’t find that page.</h1>
        <p className="agency-lead">The link may be out of date. You can call Pio or request a conversation about coverage in San Antonio, Texas.</p>
        <div className="agency-actions">
          <Link className="agency-button" href="/quote">Get a quote</Link>
          <a className="agency-text-link" href="tel:2108705200">Call (210) 870-5200</a>
        </div>
      </main>
      <Footer />
      <StickyContactBar />
    </div>
  )
}
