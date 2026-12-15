import QuoteForm from "@/components/QuoteForm"
import { hreflang, pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Solicitar una cotización | The Carrillo Agency",
  description: "Solicite una conversación con Pio Carrillo sobre seguro de vida, incluyendo vida a término, vida entera, protección hipotecaria, gastos finales, vida universal indexada y anualidades. Las primas y la cobertura están sujetas a la aprobación de la aseguradora.",
  path: "/es/quote",
  locale: "es",
  languages: hreflang.quote,
})

export default function SpanishQuotePage() {
  return <QuoteForm locale="es" />
}
