/** Minimum time before a submit is accepted when hCaptcha did not load. */
export const MIN_SUBMIT_MS = 4000

export type GuardResult =
  | { ok: true }
  | { ok: false; silent: true }
  | { ok: false; silent: false; message: string }

export function guardInquiry({
  company,
  botcheck,
  startedAt,
  now,
  captchaRequired,
  captchaToken,
  captchaMessage,
  tooFastMessage,
}: {
  company: string
  botcheck: string
  startedAt: number
  now: number
  captchaRequired: boolean
  captchaToken: string
  captchaMessage: string
  tooFastMessage: string
}): GuardResult {
  if (company.trim() || botcheck.trim()) return { ok: false, silent: true }
  if (captchaRequired) {
    if (!captchaToken.trim()) return { ok: false, silent: false, message: captchaMessage }
    return { ok: true }
  }
  if (now - startedAt < MIN_SUBMIT_MS) return { ok: false, silent: false, message: tooFastMessage }
  return { ok: true }
}
