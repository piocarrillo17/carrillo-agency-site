import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, CircleCheck, ShieldCheck } from "lucide-react"
import { BookingLink, BrokerBio, GoogleProfileLink, LicenseLine, ReviewList } from "@/components/SitePieces"
import { hreflang, pageMetadata } from "@/lib/seo"
import { siteConfig } from "@/lib/siteConfig"

export const metadata = pageMetadata({
  title: "Protección hipotecaria en San Antonio, Texas | The Carrillo Agency",
  description: "Orientación sobre protección hipotecaria y seguro de vida para propietarios de vivienda en San Antonio, Texas. Hable con Pio Carrillo. Las primas y la cobertura están sujetas a la aprobación de la aseguradora.",
  path: "/es",
  locale: "es",
  languages: hreflang.home,
})

export default function SpanishHome() {
  return (
    <main className="agency-home" id="main-content">
      <section className="agency-hero">
        <div className="agency-wrap agency-split">
          <div>
            <h1>Protección hipotecaria para propietarios de vivienda en <em>San Antonio, Texas.</em></h1>
            <p className="agency-lead">Su familia. Su hogar. Su próximo capítulo. Reciba orientación clara sobre una cobertura que puede ayudar a las personas que usted quiere a continuar con la hipoteca.</p>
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
      <section className="agency-section agency-wrap">
        <div className="agency-section-heading">
          <div>
            <p className="agency-eyebrow">EMPIECE POR LO QUE IMPORTA</p>
            <h2>Un poco de claridad para San Antonio, Texas.<br />Un siguiente paso con más confianza.</h2>
          </div>
          <p>No necesita conocer cada término de seguros. Empezamos por sus metas, revisamos las posibilidades y respondemos las preguntas que importan.</p>
        </div>
        <div className="agency-cards">
          <Link className="agency-card" href="/es/coverage/mortgage-protection">
            <p className="agency-eyebrow">Protección hipotecaria</p>
            <h3>Proteja su hogar</h3>
            <p>Entienda cómo un seguro de vida puede ayudar a su familia a continuar con la hipoteca.</p>
            <span className="agency-card-link">Leer la guía <ArrowUpRight size={18} /></span>
          </Link>
          <Link className="agency-card" href="/es/quote">
            <p className="agency-eyebrow">Conversación</p>
            <h3>Hable con Pio</h3>
            <p>Cuéntenos sobre su familia, su hipoteca y su presupuesto. La cobertura está sujeta a la aprobación de la aseguradora.</p>
            <span className="agency-card-link">Solicitar una cotización <ArrowUpRight size={18} /></span>
          </Link>
          <Link className="agency-card" href="/learn">
            <p className="agency-eyebrow">En inglés</p>
            <h3>Centro de aprendizaje</h3>
            <p>Diez guías sobre seguro de vida, gastos finales, beneficios en vida y jubilación. Esas páginas están en inglés.</p>
            <span className="agency-card-link">Ver las guías <ArrowUpRight size={18} /></span>
          </Link>
        </div>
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
              ["01", "Cuénteme lo que importa", "Su familia, su hipoteca, su presupuesto y sus planes."],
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
