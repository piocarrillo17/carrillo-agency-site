import QuoteForm from "@/components/QuoteForm"
import { hreflang, pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Get a Life Insurance Quote | The Carrillo Agency",
  description: "Request a conversation with Pio Carrillo about life insurance, including term, whole life, mortgage protection, final expense, indexed universal life, and annuities. Pricing and coverage are subject to approval by the carrier.",
  path: "/quote",
  languages: hreflang.quote,
})

export default function QuotePage() {
  return <QuoteForm />
}
