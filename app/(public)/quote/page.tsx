import QuoteForm from "@/components/QuoteForm"
import { hreflang, pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Get a Quote | The Carrillo Agency",
  description: "Request a conversation with Pio Carrillo about mortgage protection and life insurance in San Antonio, Texas. Pricing and coverage are subject to approval by the carrier.",
  path: "/quote",
  languages: hreflang.quote,
})

export default function QuotePage() {
  return <QuoteForm />
}
