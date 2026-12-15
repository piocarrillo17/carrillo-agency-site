import Link from "next/link"
import { LicenseLine } from "@/components/SitePieces"
import { hreflang, pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Protección hipotecaria | The Carrillo Agency",
  description: "La protección hipotecaria es un seguro de vida que puede ayudar a una familia con la hipoteca después de un fallecimiento cubierto. La cobertura está sujeta a la evaluación de riesgo, a la disponibilidad en su estado, a las exclusiones y a los términos del contrato.",
  path: "/es/coverage/mortgage-protection",
  locale: "es",
  languages: hreflang.mortgage,
})

export default function SpanishMortgageProtection() {
  return (
    <main id="main-content" className="agency-section agency-wrap" style={{ maxWidth: 1000, lineHeight: 1.8 }}>
      <Link href="/es" className="agency-text-link">Volver al inicio →</Link>
      <h1>Protección hipotecaria<br />para las personas que usted quiere.</h1>
      <p className="agency-lead">Un seguro de vida puede ayudar a su familia a manejar los pagos de la hipoteca después de un fallecimiento cubierto.</p>
      <LicenseLine locale="es" />
      <h2>Cómo funciona el beneficio</h2>
      <p>Una póliza de propiedad individual generalmente paga a los beneficiarios designados. Ellos deciden cómo usar el dinero, a menos que los beneficios se hayan cedido. Compare un monto para liquidar la hipoteca, un pago parcial o una cobertura para un periodo de pagos, según las necesidades de su familia.</p>
      <h2>Qué conviene comparar</h2>
      <ul>
        <li>El monto de cobertura y el tiempo durante el cual necesita protección.</li>
        <li>Las garantías de la prima, los requisitos de evaluación de riesgo, las exclusiones y los límites del beneficio.</li>
        <li>Los seguros que ya tiene, sus ahorros y el ingreso que necesitaría su hogar.</li>
        <li>Cualquier beneficio en vida, sus condiciones, su costo y el efecto sobre el beneficio por fallecimiento que quede.</li>
      </ul>
      <h2>Mantenga claros los detalles</h2>
      <p>El seguro de vida de protección hipotecaria es distinto del seguro hipotecario privado (PMI) que exige el prestamista y del seguro de vivienda. Se necesita un reclamo cubierto y una cobertura suficiente para que los beneficios apoyen sus metas. La evaluación simplificada aún puede incluir preguntas de salud. Las primas y los beneficios varían según el producto. La agencia es independiente de su prestamista y de los programas hipotecarios del gobierno.</p>
      <p className="agency-small">La cobertura está sujeta a la evaluación de riesgo de la aseguradora, a la disponibilidad en su estado, a las exclusiones y a los términos del contrato. Solicite la póliza y la ilustración que correspondan a su situación. Las primas y la cobertura están sujetas a la aprobación de la aseguradora. <Link href="/legal" className="underline">Lea las divulgaciones de seguros (en inglés)</Link>.</p>
      <Link href="/es/quote" className="agency-button">Conversar sobre protección hipotecaria →</Link>
    </main>
  )
}
