import Link from "next/link";
import { hreflang, pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata({
  title: "Mortgage Protection Life Insurance | The Carrillo Agency",
  description: "Mortgage protection is life insurance that can help a family with a mortgage after a covered death. Coverage is subject to underwriting, state availability, exclusions, and contract terms.",
  path: "/coverage/mortgage-protection",
  languages: hreflang.mortgage,
});
export default function MortgageProtection(){return <main id="main-content" className="agency-section agency-wrap" style={{maxWidth:1000,lineHeight:1.8}}>
<Link href="/learn#mortgage-protection" className="agency-text-link">Explore coverage guides →</Link><h1>Mortgage protection<br/>for the people you love.</h1><p className="agency-lead">Life insurance can help your family manage mortgage payments after a covered death.</p>
<h2>How the benefit works</h2><p>An individually owned policy generally pays the named beneficiaries. They decide how to use the proceeds, unless benefits have been assigned. Compare a full payoff amount, a partial payoff, or coverage for a period of mortgage payments based on your family’s needs.</p>
<h2>What to compare</h2><ul><li>The coverage amount and length of time you need protection.</li><li>Premium guarantees, underwriting requirements, exclusions, and benefit limits.</li><li>Existing insurance, savings, and the income your household would need.</li><li>Any living benefit rider, its qualifying conditions, costs, and effect on the remaining death benefit.</li></ul>
<h2>Keep the details clear</h2><p>Mortgage protection life insurance differs from lender-required PMI and homeowners insurance. A covered claim and adequate coverage are necessary for benefits to support your goals. Simplified underwriting can still require health questions. Premiums and benefits vary by product. The agency is independent of your lender and government mortgage programs.</p><p className="agency-small">Coverage is subject to underwriting, state availability, exclusions, and contract terms. Ask for the policy and illustration that apply to your situation. <Link href="/legal" className="underline">Read insurance disclosures</Link>.</p><Link href="/quote" className="agency-button">Discuss mortgage protection →</Link></main>}