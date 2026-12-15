import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, CircleCheck, ShieldCheck } from "lucide-react"
import { BookingLink, BrokerBio, GoogleProfileLink, LicenseLine, ReviewList } from "@/components/SitePieces"
import { hreflang, pageMetadata } from "@/lib/seo"
import { siteConfig } from "@/lib/siteConfig"

export const metadata = pageMetadata({
  title: "Seguro de vida | The Carrillo Agency",
  description: "Seguro de vida para proteger a su familia y construir para el futuro. Vida a término, vida entera, protección hipotecaria, gastos finales, vida universal indexada y anualidades. Las primas y la cobertura están sujetas a la aprobación de la aseguradora.",
  path: "/es",
  locale: "es",
  languages: hreflang.home,
})

const uses = [
  { title: "Protección hipotecaria", text: "Un seguro de vida que puede ayudar a su familia a continuar con la hipoteca después de un fallecimiento cubierto. En general, los beneficiarios deciden cómo usar el dinero.", href: "/es/coverage/mortgage-protection", link: "Leer la guía" },
  { title: "Gastos finales", text: "Una póliza de vida más pequeña que puede ayudar a sus seres queridos a cubrir el funeral y otras cuentas finales. Pregunte desde cuándo se paga el beneficio completo.", href: "/coverage/final-expense", link: "Leer la guía (en inglés)" },
  { title: "Vida universal indexada (IUL)", text: "Cobertura permanente con un componente de valor en efectivo. Algunos créditos de interés siguen una fórmula ligada a un índice. El crecimiento ilustrado es ilustrativo, no una garantía. Los beneficios en vida pueden incluir el acceso a una parte del beneficio por fallecimiento por una enfermedad crítica, crónica o terminal que califique, según la póliza.", href: "/learn#iul", link: "Leer la guía (en inglés)" },
  { title: "Anualidades / ingresos para el retiro", text: "Un contrato de seguro que puede apoyar un ingreso de retiro. Las garantías dependen de la aseguradora y del contrato. Los valores ilustrados son ilustrativos, no una garantía.", href: "/retirement", link: "Leer la guía (en inglés)" },
  { title: "Seguro de vida a término", text: "Cobertura por un número determinado de años, a menudo para proteger el ingreso y a las personas que dependen de usted. En general, el seguro a término no tiene valor en efectivo.", href: "/coverage/life-insurance", link: "Leer la guía (en inglés)" },
  { title: "Vida entera / beneficios en vida", text: "Protección permanente con valores en efectivo contractuales cuando se pagan las primas requeridas. Los dividendos, cuando existen, no están garantizados. Los beneficios en vida pueden incluir el acceso a una parte del beneficio por fallecimiento por una enfermedad crítica, crónica o terminal que califique, según la póliza.", href: "/learn#permanent-life", link: "Leer la guía (en inglés)" },
]

export default function SpanishHome() {
  return (
    <main className="agency-home" id="main-content">
      <section className="agency-hero">
        <div className="agency-wrap agency-split">
          <div>
            <p className="agency-eyebrow">FE, FAMILIA Y EL FUTURO</p>
            <h1>Seguro de vida para las personas que usted quiere <em>y el futuro que está construyendo.</em></h1>
            <p className="agency-lead">El seguro de vida es una herramienta flexible. Puede ayudar a proteger a su familia y puede formar parte de cómo se prepara para lo que viene. Le explicamos qué hace una póliza, cuánto cuesta y qué opciones encajan con sus planes.</p>
            <div className="agency-actions">
              <Link className="agency-button" href="/es/quote">Solicitar una cotización <ArrowUpRight size={18} /></Link>
              <a className="agency-text-link" href="tel:2108705200">Llamar al (210) 870-5200</a>
            </div>
            <LicenseLine locale="es" />
            <BookingLink label="Reserve una llamada de 15 minutos" />
            <BrokerBio locale="es" />
            <p className="agency-small">Una conversación personal. Respuestas claras. Sin presión. Las primas y la cobertura están sujetas a la aprobación de la aseguradora.</p>
            <div className="agency-spanish">
              <p><strong>Hablamos español.</strong> Llame o envíe un mensaje de texto cuando le convenga.</p>
              <a href="tel:2108705200">Llamar</a>
              <a href="sms:2108705200">Mensaje de texto</a>
              <Link href="/">English</Link>
            </div>
          </div>
          <div className="agency-hero-photo">
            <Image src="/headshot-professional.jpg" alt="Pio Carrillo, su agente de seguros independiente" width={620} height={700} priority />
            <div className="agency-photo-note"><ShieldCheck size={25} /><div><strong>Orientación directa. Un rostro conocido.</strong><span>Trabaje directamente con Pio Carrillo.</span></div></div>
          </div>
        </div>
      </section>
      <section className="agency-trust">
        <div className="agency-wrap">
          <span><CircleCheck size={18} /> Agente de seguros independiente</span>
          <span><CircleCheck size={18} /> Atención personal</span>
          <span><CircleCheck size={18} /> Consultas sin costo</span>
          <GoogleProfileLink label="Perfil de Google" />
        </div>
      </section>
      <section className="agency-section agency-wrap" aria-labelledby="uses-heading">
        <div className="agency-section-heading">
          <div>
            <p className="agency-eyebrow">UNA PÓLIZA, VARIOS PROPÓSITOS</p>
            <h2 id="uses-heading">Lo que el seguro de vida puede hacer por usted.</h2>
          </div>
          <p>Empiece por el trabajo que quiere que haga la cobertura. La protección hipotecaria es uno de esos trabajos. La disponibilidad, los beneficios y el costo dependen de la póliza y de la aprobación de la aseguradora.</p>
        </div>
        <div className="agency-cards">
          {uses.map((item) => (
            <Link className="agency-card" href={item.href} key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <span className="agency-card-link">{item.link} <ArrowUpRight size={18} /></span>
            </Link>
          ))}
        </div>
        <p className="agency-small" style={{ marginTop: "28px" }}>El crecimiento o el ingreso ilustrado es ilustrativo, no una garantía. Las primas y la cobertura están sujetas a la aprobación de la aseguradora.</p>
      </section>
      <ReviewList items={siteConfig.reviews} title="Lo que han compartido los clientes" />
      <section className="agency-about">
        <div className="agency-wrap agency-split">
          <div>
            <p className="agency-eyebrow">CONOZCA A SU AGENTE</p>
            <h2>Primero la conversación.<br />Después la póliza.</h2>
            <p className="agency-lead">Soy Pio Carrillo. Como esposo y padre, entiendo que proteger a su familia empieza por comprender lo que necesita.</p>
            <p>Le ayudo a comparar coberturas de varias aseguradoras, a entender las diferencias y a buscar un enfoque que se ajuste a su presupuesto. Hablaremos de lo que hace una póliza, de lo que cuesta y de lo que puede esperar con el tiempo.</p>
            <Link className="agency-text-link" href="/es/quote">Empecemos la conversación →</Link>
          </div>
          <div className="agency-steps">
            {[
              ["01", "Cuénteme lo que importa", "Su familia, sus metas, su presupuesto y sus planes."],
              ["02", "Entienda sus opciones", "Compare cobertura, primas, beneficios y limitaciones."],
              ["03", "Elija con claridad", "Solicite la póliza cuando esté listo. La cobertura está sujeta a la aprobación de la aseguradora."],
            ].map(([n, t, d]) => (
              <div key={n}><span>{n}</span><div><h3>{t}</h3><p>{d}</p></div></div>
            ))}
          </div>
        </div>
      </section>
      <section className="agency-cta">
        <div className="agency-wrap">
          <p className="agency-eyebrow">EL SIGUIENTE PASO</p>
          <h2>Hagamos un plan<br />para las personas que usted quiere.</h2>
          <div className="agency-actions">
            <Link href="/es/quote" className="agency-button">Solicitar una cotización <ArrowUpRight size={18} /></Link>
            <a href="tel:2108705200">Llamar al (210) 870-5200</a>
            <a href="sms:2108705200">Enviar un mensaje de texto</a>
          </div>
          <LicenseLine locale="es" />
        </div>
      </section>
    </main>
  )
}
