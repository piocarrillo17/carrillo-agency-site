"use client"

import HCaptcha from "@hcaptcha/react-hcaptcha"
import { useRef } from "react"
import { WEB3FORMS_HCAPTCHA_SITEKEY } from "@/lib/siteConfig"

export default function CaptchaField({
  locale,
  theme,
  onToken,
  onUnavailable,
}: {
  locale: "en" | "es"
  theme: "light" | "dark"
  onToken: (token: string) => void
  onUnavailable: () => void
}) {
  const ref = useRef<HCaptcha>(null)
  return (
    <HCaptcha
      ref={ref}
      sitekey={WEB3FORMS_HCAPTCHA_SITEKEY}
      reCaptchaCompat={false}
      languageOverride={locale === "es" ? "es" : "en"}
      theme={theme}
      onVerify={(token) => onToken(token)}
      onExpire={() => onToken("")}
      onError={() => onUnavailable()}
    />
  )
}
