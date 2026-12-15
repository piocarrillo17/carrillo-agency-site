import { WEB3FORMS_ACCESS_KEY } from "@/lib/siteConfig"

export const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit"

export type InquiryBackup = {
  kind: "quote" | "recruiting"
  language: string
  firstName: string
  lastName: string
  email: string
  phone: string
  state: string
  coverage: string
  coverageAmount: string
  message: string
  license: string
  experience: string
  goals: string
  contactMethod: string
  textPermission: string
  company: string
}

export function backupFromForm(data: FormData, kind: InquiryBackup["kind"]): InquiryBackup {
  const get = (key: string) => String(data.get(key) || "")
  return {
    kind,
    language: get("language") || "en",
    firstName: get("First Name"),
    lastName: get("Last Name"),
    email: get("email"),
    phone: get("Phone"),
    state: get("State"),
    coverage: get("Desired Coverage"),
    coverageAmount: get("Coverage Amount"),
    message: get("Message"),
    license: get("License"),
    experience: get("Experience"),
    goals: get("Goals"),
    contactMethod: get("Preferred contact method"),
    textPermission: get("Optional text permission"),
    company: get("company"),
  }
}

export async function postToWeb3Forms(data: FormData) {
  if (!data.get("access_key")) data.set("access_key", WEB3FORMS_ACCESS_KEY)
  data.delete("company")
  const response = await fetch(WEB3FORMS_ENDPOINT, {
    method: "POST",
    body: data,
    headers: { Accept: "application/json" },
  })
  const result = await response.json().catch(() => ({}))
  if (!response.ok || result.success !== true) throw new Error("Submission failed")
}

/** Best-effort copy. Never surfaces a failure to the person who submitted the form. */
export async function backupLead(payload: InquiryBackup) {
  try {
    await fetch("/api/lead-backup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
  } catch {
    /* The email submission already succeeded. */
  }
}
