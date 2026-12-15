"use client"

import { usePathname } from "next/navigation"
import { useEffect } from "react"

export default function LocaleScope({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const lang = pathname === "/es" || pathname.startsWith("/es/") ? "es" : "en"
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])
  return (
    <div lang={lang} className="public-refresh min-h-screen" style={{ background: "#0B1929", color: "#fff", fontFamily: "var(--font-montserrat), Arial, sans-serif" }}>
      {children}
    </div>
  )
}
