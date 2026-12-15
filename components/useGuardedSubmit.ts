"use client"

import { useEffect, useRef, useState, type FormEvent } from "react"
import { guardInquiry } from "@/lib/inquiryGuard"
import { backupFromForm, backupLead, postToWeb3Forms, type InquiryBackup } from "@/lib/submitInquiry"

export function useGuardedSubmit(locale: "en" | "es", kind: InquiryBackup["kind"]) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle")
  const [notice, setNotice] = useState("")
  const [captchaToken, setCaptchaToken] = useState("")
  const [captchaRequired, setCaptchaRequired] = useState(true)
  const startedAt = useRef<number | null>(null)
  useEffect(() => {
    startedAt.current = Date.now()
  }, [])
  const captchaMessage = locale === "es"
    ? "Complete la verificación antes de enviar."
    : "Please complete the captcha before submitting."
  const tooFastMessage = locale === "es"
    ? "Tómese un momento para revisar sus datos y vuelva a enviar el formulario."
    : "Please take a moment to review your details, then submit again."

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === "sending") return
    const form = event.currentTarget
    const data = new FormData(form)
    const guard = guardInquiry({
      company: String(data.get("company") || ""),
      botcheck: String(data.get("botcheck") || ""),
      startedAt: startedAt.current ?? Number.POSITIVE_INFINITY,
      now: Date.now(),
      captchaRequired,
      captchaToken,
      captchaMessage,
      tooFastMessage,
    })
    if (!guard.ok) {
      if (guard.silent) {
        form.reset()
        setNotice("")
        setStatus("success")
        return
      }
      setNotice(guard.message)
      setStatus("error")
      return
    }
    data.set("Submitted at (UTC)", new Date().toISOString())
    if (captchaToken) data.set("h-captcha-response", captchaToken)
    const backup = backupFromForm(data, kind)
    setStatus("sending")
    setNotice("")
    try {
      await postToWeb3Forms(data)
      await backupLead(backup)
      form.reset()
      setCaptchaToken("")
      startedAt.current = Date.now()
      setStatus("success")
    } catch {
      setNotice("")
      setStatus("error")
    }
  }

  return { status, notice, onSubmit, setCaptchaToken, setCaptchaRequired }
}
