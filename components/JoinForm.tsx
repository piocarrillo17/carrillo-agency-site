"use client"

import ContactNotice from "@/components/ContactNotice"
import CaptchaField from "@/components/CaptchaField"
import HoneypotFields from "@/components/HoneypotFields"
import { useGuardedSubmit } from "@/components/useGuardedSubmit"
import { WEB3FORMS_ACCESS_KEY } from "@/lib/siteConfig"

const midnight = "#485747"
const yellow = "#e0b990"

export default function JoinForm() {
  const { status, notice, onSubmit, setCaptchaToken, setCaptchaRequired } = useGuardedSubmit("en", "recruiting")
  return (
    <form
      action="https://api.web3forms.com/submit"
      method="POST"
      onSubmit={onSubmit}
      aria-busy={status === "sending"}
      className="flex flex-col gap-5 rounded-2xl p-8"
      style={{ background: "#fffaf3", border: "1.5px solid #e2e8f0", boxShadow: "0 4px 32px rgba(72,87,71,0.08)" }}
    >
      <input type="hidden" name="access_key" value={WEB3FORMS_ACCESS_KEY} />
      <input type="hidden" name="subject" value="New Agent Application — Carrillo Agency" />
      <input type="hidden" name="language" value="en" />
      <HoneypotFields />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {[
          { label: "First Name", name: "First Name", placeholder: "John" },
          { label: "Last Name", name: "Last Name", placeholder: "Doe" },
        ].map(({ label, name, placeholder }) => (
          <div key={name}>
            <label htmlFor={name} className="block font-bold mb-1.5" style={{ color: midnight, fontSize: "0.8rem", fontWeight: 700 }}>{label} (required)</label>
            <input id={name} type="text" name={name} required placeholder={placeholder}
              className="w-full rounded-lg px-4 py-3 focus:outline-none"
              style={{ background: "#fffaf3", border: "1.5px solid #d1d5db", color: midnight, fontSize: "0.9rem", fontFamily: "inherit" }} />
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="join-Phone" className="block font-bold mb-1.5" style={{ color: midnight, fontSize: "0.8rem", fontWeight: 700 }}>Phone Number (required)</label>
          <input type="tel" id="join-Phone" name="Phone" required placeholder="(210) 000-0000"
            className="w-full rounded-lg px-4 py-3 focus:outline-none"
            style={{ background: "#fffaf3", border: "1.5px solid #d1d5db", color: midnight, fontSize: "0.9rem", fontFamily: "inherit" }} />
        </div>
        <div>
          <label htmlFor="join-Email" className="block font-bold mb-1.5" style={{ color: midnight, fontSize: "0.8rem", fontWeight: 700 }}>Email Address (required)</label>
          <input type="email" id="join-Email" name="email" required placeholder="john@email.com"
            className="w-full rounded-lg px-4 py-3 focus:outline-none"
            style={{ background: "#fffaf3", border: "1.5px solid #d1d5db", color: midnight, fontSize: "0.9rem", fontFamily: "inherit" }} />
        </div>
      </div>
      <div>
        <label htmlFor="join-State" className="block font-bold mb-1.5" style={{ color: midnight, fontSize: "0.8rem", fontWeight: 700 }}>State</label>
        <input type="text" id="join-State" name="State" placeholder="Texas"
          className="w-full rounded-lg px-4 py-3 focus:outline-none"
          style={{ background: "#fffaf3", border: "1.5px solid #d1d5db", color: midnight, fontSize: "0.9rem", fontFamily: "inherit" }} />
      </div>
      <div>
        <label htmlFor="join-License" className="block font-bold mb-1.5" style={{ color: midnight, fontSize: "0.8rem", fontWeight: 700 }}>License Status</label>
        <select id="join-License" name="License"
          className="w-full rounded-lg px-4 py-3 focus:outline-none"
          style={{ background: "#fffaf3", border: "1.5px solid #d1d5db", color: midnight, fontSize: "0.9rem", fontFamily: "inherit" }}>
          <option>No license yet — I need guidance</option>
          <option>Life license — active</option>
          <option>Life & Health license — active</option>
          <option>In progress</option>
        </select>
      </div>
      <div>
        <label htmlFor="join-Experience" className="block font-bold mb-1.5" style={{ color: midnight, fontSize: "0.8rem", fontWeight: 700 }}>Sales or Insurance Experience</label>
        <select id="join-Experience" name="Experience"
          className="w-full rounded-lg px-4 py-3 focus:outline-none"
          style={{ background: "#fffaf3", border: "1.5px solid #d1d5db", color: midnight, fontSize: "0.9rem", fontFamily: "inherit" }}>
          <option>No experience — brand new</option>
          <option>Some sales experience</option>
          <option>Insurance experience</option>
          <option>Experienced agent looking for a better opportunity</option>
        </select>
      </div>
      <div>
        <label htmlFor="join-Goals" className="block font-bold mb-1.5" style={{ color: midnight, fontSize: "0.8rem", fontWeight: 700 }}>Tell us about your goals</label>
        <textarea id="join-Goals" name="Goals" rows={4}
          placeholder="What are you looking to build? Why are you interested in joining The Carrillo Agency?"
          className="w-full rounded-lg px-4 py-3 focus:outline-none resize-none"
          style={{ background: "#fffaf3", border: "1.5px solid #d1d5db", color: midnight, fontSize: "0.9rem", fontFamily: "inherit" }} />
      </div>
      <ContactNotice recruiting />
      <CaptchaField locale="en" theme="light" onToken={setCaptchaToken} onUnavailable={() => setCaptchaRequired(false)} />
      <button type="submit" disabled={status === "sending"}
        className="w-full py-4 rounded-xl text-black mt-2 transition-all hover:opacity-90"
        style={{ background: yellow, fontWeight: 900, fontSize: "0.9rem", letterSpacing: "0.08em" }}>
        {status === "sending" ? "SENDING…" : "SUBMIT MY APPLICATION"}
      </button>
      <div aria-live="polite" role="status">
        {status === "success" && <p style={{ color: midnight }}>Thank you. Your application was submitted. Pio will follow up using your preferred contact method.</p>}
        {status === "error" && <p role="alert" style={{ color: midnight }}>{notice || "Your application could not be confirmed. Please try again or call (210) 870-5200."}</p>}
      </div>
      <p className="text-center" style={{ color: "#71645b", fontSize: "0.75rem", fontWeight: 300 }}>
        Pio will follow up using your preferred contact method.
      </p>
    </form>
  )
}
