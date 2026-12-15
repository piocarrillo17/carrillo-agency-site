"use client"

import ContactNotice from "@/components/ContactNotice"
import CaptchaField from "@/components/CaptchaField"
import HoneypotFields from "@/components/HoneypotFields"
import { BookingLink, LicenseLine } from "@/components/SitePieces"
import { useGuardedSubmit } from "@/components/useGuardedSubmit"
import { WEB3FORMS_ACCESS_KEY } from "@/lib/siteConfig"

const fieldStyle = {
  background: "#0B1929",
  border: "1.5px solid rgba(201,168,76,0.3)",
  color: "#fff",
  fontSize: "0.9rem",
  fontFamily: "inherit",
} as const

export default function QuoteForm({ locale = "en" }: { locale?: "en" | "es" }) {
  const es = locale === "es"
  const { status, notice, onSubmit, setCaptchaToken, setCaptchaRequired } = useGuardedSubmit(locale, "quote")
  const copy = es
    ? {
        eyebrow: "Sin presión. Sin obligación.",
        titleBefore: "Solicite su ",
        titleEm: "cotización",
        lead: "Complete el formulario y Pio se comunicará con usted para conversar sobre sus metas de cobertura y las opciones disponibles. Las primas y la cobertura están sujetas a la aprobación de la aseguradora.",
        intro: "Solicite una conversación con sus datos de contacto. No incluya información médica, bancaria ni su número de Seguro Social. Web3Forms procesa su solicitud y la entrega por correo electrónico.",
        first: "Nombre",
        last: "Apellido",
        email: "Correo electrónico",
        phone: "Teléfono",
        coverage: "Cobertura deseada",
        coveragePlaceholder: "Seleccione un tipo de cobertura…",
        state: "Estado de residencia",
        statePlaceholder: "Por ejemplo, Texas",
        amount: "Monto estimado de cobertura",
        amountPlaceholder: "Aún no lo sé",
        message: "¿Hay algo más que debamos saber?",
        messagePlaceholder: "Comparta sus metas de cobertura o el mejor horario para llamarle. Omita información sensible.",
        submit: "SOLICITAR MI COTIZACIÓN",
        sending: "ENVIANDO…",
        success: "Gracias. Su solicitud se envió correctamente. Pio se comunicará con usted.",
        footnote: "Sin correo no deseado. Sin presión. Pio se comunicará por el método que usted prefiera.",
        subject: "New Quote Request — Carrillo Agency (español)",
        book: "Reserve una llamada de 15 minutos",
      }
    : {
        eyebrow: "No Pressure. No Obligation.",
        titleBefore: "Get Your ",
        titleEm: "Free Quote",
        lead: "Fill out the form below and Pio will follow up to discuss your coverage goals and available options. Pricing and coverage are subject to approval by the carrier.",
        intro: "Request a conversation using your contact details. Please do not include medical, banking, or Social Security information. Your request is processed by Web3Forms and delivered by email.",
        first: "First Name",
        last: "Last Name",
        email: "Email Address",
        phone: "Phone Number",
        coverage: "Desired Coverage",
        coveragePlaceholder: "Select a coverage type…",
        state: "State of Residence",
        statePlaceholder: "e.g. Texas",
        amount: "Estimated Coverage Amount Needed",
        amountPlaceholder: "Not sure yet",
        message: "Anything else we should know?",
        messagePlaceholder: "Share your coverage goals or best time to call. Please omit sensitive information.",
        submit: "GET MY FREE QUOTE",
        sending: "SENDING…",
        success: "Thank you! Your request was submitted successfully. Pio will be in touch.",
        footnote: "No spam. No pressure. Pio will follow up using your preferred contact method.",
        subject: "New Quote Request — Carrillo Agency",
        book: "Book a 15-minute call",
      }

  const options = es
    ? ["Protección hipotecaria", "Seguro de vida a término", "Seguro de vida entera", "Gastos finales", "Protección de ingresos por incapacidad", "Enfermedad crítica / beneficios en vida", "Vida universal indexada (IUL)", "Vida libre de deudas", "Anualidad / ingresos de jubilación", "No estoy seguro — necesito orientación"]
    : ["Mortgage Protection", "Term Life Insurance", "Whole Life Insurance", "Final Expense", "Disability Income Protection", "Critical Illness / Living Benefits", "Indexed Universal Life (IUL)", "Debt-Free Life", "Annuity / Retirement Income", "Not sure — I need guidance"]

  const amounts = es
    ? ["Menos de $50,000", "$50,000 – $100,000", "$100,000 – $250,000", "$250,000 – $500,000", "$500,000 – $1,000,000", "$1,000,000 o más"]
    : ["Under $50,000", "$50,000 – $100,000", "$100,000 – $250,000", "$250,000 – $500,000", "$500,000 – $1,000,000", "$1,000,000+"]

  return (
    <main id="main-content" className="min-h-screen py-24 px-6" style={{ background: "#0B1929" }}>
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-[#C9A84C] text-sm font-semibold tracking-widest uppercase mb-3">{copy.eyebrow}</p>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            {copy.titleBefore}<span style={{ color: "#C9A84C" }}>{copy.titleEm}</span>
          </h1>
          <p className="text-[#94A3B8] text-lg max-w-md mx-auto">{copy.lead}</p>
          <div className="mt-4 flex flex-col items-center gap-2">
            <LicenseLine locale={locale} />
            <BookingLink label={copy.book} />
          </div>
        </div>

        <form
          action="https://api.web3forms.com/submit"
          method="POST"
          onSubmit={onSubmit}
          aria-busy={status === "sending"}
          className="flex flex-col gap-5 rounded-2xl p-8"
          style={{ background: "#112240", border: "1.5px solid rgba(201,168,76,0.2)", boxShadow: "0 4px 32px rgba(0,0,0,0.3)" }}
        >
          <input type="hidden" name="access_key" value={WEB3FORMS_ACCESS_KEY} />
          <input type="hidden" name="subject" value={copy.subject} />
          <input type="hidden" name="from_name" value="Carrillo Agency Website" />
          <input type="hidden" name="language" value={locale} />
          <HoneypotFields />
          <p className="text-sm">{copy.intro}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Field id={es ? "es-first" : "First Name"} label={copy.first} name="First Name" placeholder={es ? "Ana" : "John"} />
            <Field id={es ? "es-last" : "Last Name"} label={copy.last} name="Last Name" placeholder={es ? "García" : "Doe"} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor={es ? "es-email" : "email"} className="block font-bold mb-1.5 text-white" style={{ fontSize: "0.8rem" }}>{copy.email} *</label>
              <input type="email" id={es ? "es-email" : "email"} name="email" required placeholder={es ? "ana@correo.com" : "john@email.com"} className="w-full rounded-lg px-4 py-3 focus:outline-none" style={fieldStyle} />
            </div>
            <div>
              <label htmlFor={es ? "es-phone" : "Phone"} className="block font-bold mb-1.5 text-white" style={{ fontSize: "0.8rem" }}>{copy.phone} *</label>
              <input type="tel" id={es ? "es-phone" : "Phone"} name="Phone" required placeholder="(555) 000-0000" className="w-full rounded-lg px-4 py-3 focus:outline-none" style={fieldStyle} />
            </div>
          </div>
          <div>
            <label htmlFor={es ? "es-coverage" : "Desired Coverage"} className="block font-bold mb-1.5 text-white" style={{ fontSize: "0.8rem" }}>{copy.coverage} *</label>
            <select id={es ? "es-coverage" : "Desired Coverage"} name="Desired Coverage" required className="w-full rounded-lg px-4 py-3 focus:outline-none" style={fieldStyle}>
              <option value="">{copy.coveragePlaceholder}</option>
              {options.map((option) => <option key={option}>{option}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor={es ? "es-state" : "quote-state"} className="block font-bold mb-1.5">{copy.state}</label>
            <input id={es ? "es-state" : "quote-state"} name="State" type="text" maxLength={60} placeholder={copy.statePlaceholder} className="w-full rounded-lg px-4 py-3" />
          </div>
          <div>
            <label htmlFor={es ? "es-amount" : "Coverage Amount"} className="block font-bold mb-1.5 text-white" style={{ fontSize: "0.8rem" }}>{copy.amount}</label>
            <select id={es ? "es-amount" : "Coverage Amount"} name="Coverage Amount" className="w-full rounded-lg px-4 py-3 focus:outline-none" style={fieldStyle}>
              <option value="">{copy.amountPlaceholder}</option>
              {amounts.map((option) => <option key={option}>{option}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor={es ? "es-message" : "Message"} className="block font-bold mb-1.5 text-white" style={{ fontSize: "0.8rem" }}>{copy.message}</label>
            <textarea id={es ? "es-message" : "Message"} name="Message" rows={3} placeholder={copy.messagePlaceholder} className="w-full rounded-lg px-4 py-3 focus:outline-none resize-none" style={fieldStyle} />
          </div>
          <ContactNotice locale={locale} />
          <CaptchaField locale={locale} theme="dark" onToken={setCaptchaToken} onUnavailable={() => setCaptchaRequired(false)} />
          <button type="submit" disabled={status === "sending"} className="w-full py-4 rounded-xl font-extrabold text-black mt-2 transition-all hover:opacity-90" style={{ background: "#C9A84C", fontSize: "1rem", letterSpacing: "0.05em" }}>
            {status === "sending" ? copy.sending : copy.submit}
          </button>
          <div aria-live="polite" role="status">
            {status === "success" && <p>{copy.success}</p>}
            {status === "error" && <p role="alert">{notice || (es ? <>No pudimos confirmar su solicitud. Inténtelo de nuevo, <a href="tel:2108705200">llame al (210) 870-5200</a> o escriba a <a href="mailto:piocarrillosfg@gmail.com">piocarrillosfg@gmail.com</a>.</> : <>Your request could not be confirmed. Please try again, <a href="tel:2108705200">call (210) 870-5200</a>, or email piocarrillosfg@gmail.com.</>)}</p>}
          </div>
          <p className="text-center text-[#64748B]" style={{ fontSize: "0.75rem" }}>{copy.footnote}</p>
        </form>
      </div>
    </main>
  )
}

function Field({ id, label, name, placeholder }: { id: string; label: string; name: string; placeholder: string }) {
  return (
    <div>
      <label htmlFor={id} className="block font-bold mb-1.5 text-white" style={{ fontSize: "0.8rem" }}>{label} *</label>
      <input id={id} type="text" name={name} required placeholder={placeholder} className="w-full rounded-lg px-4 py-3 focus:outline-none focus:ring-2" style={fieldStyle} />
    </div>
  )
}
