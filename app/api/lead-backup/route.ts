import { NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"
import type { InquiryBackup } from "@/lib/submitInquiry"

export const runtime = "nodejs"

function clip(value: unknown, max: number) {
  return String(value ?? "").replace(/\s+/g, " ").trim().slice(0, max)
}

function serverCredentials() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY
  const agentId = process.env.LEAD_BACKUP_AGENT_ID
  if (!url || !key || !agentId) return null
  if (key === process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) return null
  return {
    url,
    key,
    agentId,
    agentName: process.env.LEAD_BACKUP_AGENT_NAME || "Pio Carrillo",
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<InquiryBackup>
    if (clip(body.company, 200)) return NextResponse.json({ ok: true, stored: false })

    const creds = serverCredentials()
    if (!creds) return NextResponse.json({ ok: true, stored: false })

    const firstName = clip(body.firstName, 80)
    const lastName = clip(body.lastName, 80)
    const name = `${firstName} ${lastName}`.trim()
    const email = clip(body.email, 160)
    const phone = clip(body.phone, 40)
    if (!name || (!email && !phone)) return NextResponse.json({ ok: true, stored: false })

    const kind = body.kind === "recruiting" ? "recruiting" : "quote"
    const notes = JSON.stringify({
      language: clip(body.language, 8) || "en",
      coverage: clip(body.coverage, 120),
      coverageAmount: clip(body.coverageAmount, 80),
      message: clip(body.message, 2000),
      license: clip(body.license, 160),
      experience: clip(body.experience, 160),
      goals: clip(body.goals, 2000),
      contactMethod: clip(body.contactMethod, 40),
      textPermission: clip(body.textPermission, 500),
    })

    const supabase = createClient(creds.url, creds.key, {
      auth: { persistSession: false, autoRefreshToken: false },
    })
    const { error } = await supabase.from("leads").insert({
      agent_id: creds.agentId,
      agent_name: creds.agentName,
      name,
      phone,
      email,
      state: clip(body.state, 60),
      source: kind === "recruiting" ? "Website recruiting" : "Website quote",
      lead_type: kind === "recruiting" ? "Recruiting" : clip(body.coverage, 120) || "Website quote",
      notes,
      disposition: "Not Called",
    })
    if (error) console.error("lead backup failed", error.code)
    return NextResponse.json({ ok: true, stored: !error })
  } catch {
    return NextResponse.json({ ok: true, stored: false })
  }
}
