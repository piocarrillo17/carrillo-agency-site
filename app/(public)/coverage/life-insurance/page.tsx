import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata({
  title: "Life Insurance in San Antonio, Texas | The Carrillo Agency",
  description: "Compare term and permanent life insurance with Pio Carrillo in San Antonio, Texas. Coverage is subject to underwriting, state availability, exclusions, and contract terms.",
  path: "/coverage/life-insurance",
});
export default function LifeInsurance(){return <main id="main-content" className="agency-section agency-wrap" style={{maxWidth:1000,lineHeight:1.8}}>
<h1>Life insurance in San Antonio, Texas,<br/>built around your family.</h1><p className="agency-lead">Compare protection for income needs, household expenses, and the people who depend on you.</p>
<h2>Term and permanent coverage</h2><p>Term life covers a specified period. Permanent coverage includes whole life and universal life, with different premiums, cash values, and funding requirements. The fit depends on your needs and ability to maintain coverage.</p>
<h2>Cash values and loans</h2><p>Whole life guarantees depend on contractual premium and policy requirements. Dividends are not guaranteed. Policy loans accrue interest and reduce available benefits. Lapse or surrender with outstanding loans can create taxes. Discuss tax treatment with a qualified professional.</p>
<h2>Living benefits</h2><p>Some policies include or offer accelerated death benefit riders for qualifying critical, chronic, or terminal illness. A diagnosis must meet the rider’s definitions. Amounts can be discounted or subject to charges, and using benefits reduces what remains for beneficiaries. Review eligibility and specific terms.</p><p className="agency-small">Coverage is subject to underwriting, state availability, exclusions, and contract terms. Ask for the policy and illustration that apply to your situation. <Link href="/legal" className="underline">Read insurance disclosures</Link>.</p><Link href="/learn#life-insurance" className="agency-text-link">Read the life insurance guide →</Link><div className="agency-actions"><Link href="/quote" className="agency-button">Discuss your coverage goals →</Link></div></main>}