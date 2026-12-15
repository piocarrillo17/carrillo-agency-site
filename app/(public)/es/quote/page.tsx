import QuoteForm from "@/components/QuoteForm"
import { hreflang, pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Solicitar una cotización | The Carrillo Agency",
  description: "Solicite una conversación con Pio Carrillo sobre protección hipotecaria y seguro de vida en San Antonio, Texas. Las primas y la cobertura están sujetas a la aprobación de la aseguradora.",
  path: "/es/quote",
  locale: "es",
  languages: hreflang.quote,
})

export default function SpanishQuotePage() {
  return <QuoteForm locale="es" />
}
