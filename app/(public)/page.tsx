import CarrierStrip from "@/components/CarrierStrip";
import CoveragePhoto from "@/components/CoveragePhoto";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck, House, ChartNoAxesCombined, Landmark, CircleCheck, HeartHandshake, Flower2, Sunset } from "lucide-react";
import { BookingLink, BrokerBio, GoogleProfileLink, LicenseLine, ReviewList } from "@/components/SitePieces";
import { hreflang, pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";

export const metadata = pageMetadata({
  title: "Life Insurance | The Carrillo Agency",
  description: "Life insurance for protecting your family and building for the future. Term, whole life, mortgage protection, final expense, indexed universal life, and annuities. Pricing and coverage are subject to approval by the carrier.",
  path: "/",
  languages: hreflang.home,
});

const uses = [
  { icon: House, title: "Mortgage protection", text: "Life insurance that can help your family keep up with a mortgage after a covered death. Beneficiaries generally decide how to use the proceeds.", href: "/coverage/mortgage-protection", topic: "mortgage-protection" },
  { icon: Flower2, title: "Final expense", text: "A smaller life policy that can help loved ones manage funeral costs and other final bills. Ask when the full death benefit becomes payable.", href: "/coverage/final-expense", topic: "final-expense" },
  { icon: ChartNoAxesCombined, title: "Indexed universal life (IUL)", text: "Permanent coverage with a cash-value component. Some interest credits follow an index formula. Illustrated growth is illustrative, not a guarantee. Living benefits may include access to a portion of the death benefit for a qualifying critical, chronic, or terminal illness, depending on the policy.", href: "/learn#iul", topic: "iul" },
  { icon: Sunset, title: "Annuities / retirement income", text: "An insurance contract that may support retirement income. Guarantees depend on the issuing insurer and the contract. Illustrated values are illustrative, not a guarantee.", href: "/retirement", topic: "retirement" },
  { icon: HeartHandshake, title: "Term life", text: "Coverage for a set number of years, often used to protect income and the people who depend on you. Term policies generally have no cash value.", href: "/coverage/life-insurance", topic: "life-insurance" },
  { icon: Landmark, title: "Whole life / living benefits", text: "Permanent protection with contractual cash values when required premiums are paid. Dividends, when offered, are not guaranteed. Living benefits may include access to a portion of the death benefit for a qualifying critical, chronic, or terminal illness, depending on the policy.", href: "/learn#permanent-life", topic: "permanent-life" },
];

export default function Home() {
  return <main className="agency-home" id="main-content">
    <section className="agency-hero"><div className="agency-wrap agency-split">
      <div>
        <p className="agency-eyebrow">FAITH, FAMILY, AND THE FUTURE</p>
        <h1>Life insurance for the people you love <em>and the future you’re building.</em></h1>
        <p className="agency-lead">Life insurance is a flexible tool. It can help protect your family, and it can be part of how you prepare for what’s ahead. We’ll explain what a policy does, what it costs, and which options fit your plans.</p>
        <div className="agency-actions">
          <Link className="agency-button" href="/quote">Get a quote <ArrowUpRight size={18} /></Link>
          <a className="agency-text-link" href="tel:2108705200">Call (210) 870-5200</a>
        </div>
        <LicenseLine />
        <BookingLink label="Book a 15-minute call" />
        <BrokerBio />
        <p className="agency-small">A personal conversation. Clear answers. No pressure. Pricing and coverage are subject to approval by the carrier.</p>
        <div className="agency-spanish">
          <p><strong>Hablamos español.</strong> Puede llamar o enviar un mensaje de texto.</p>
          <a href="tel:2108705200">Llamar</a>
          <a href="sms:2108705200">Mensaje de texto</a>
          <Link href="/es">Ver en español</Link>
        </div>
      </div>
      <div className="agency-hero-photo"><Image src="/headshot-professional.jpg" alt="Pio Carrillo, your independent insurance broker" width={620} height={700} priority /><div className="agency-photo-note"><ShieldCheck size={25} /><div><strong>Real guidance. A familiar face.</strong><span>Work directly with Pio Carrillo.</span></div></div></div>
    </div></section>
    <section className="agency-trust"><div className="agency-wrap"><span><CircleCheck size={18} /> Independent insurance broker</span><span><CircleCheck size={18} /> Personal attention</span><span><CircleCheck size={18} /> Complimentary consultations</span><GoogleProfileLink label="Google Business Profile" /></div></section>
    <section className="agency-wrap agency-family-strip" aria-label="The people and moments worth protecting">
      {[{src:"https://images.unsplash.com/photo-1609220136736-443140cffec6?w=900&q=85",alt:"Family enjoying time together outdoors",caption:"For the people you love."},{src:"https://images.unsplash.com/photo-1511895426328-dc8714191300?w=700&q=85",alt:"Parents spending time outdoors with their children",caption:"For the memories still to come."},{src:"https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=700&q=85",alt:"Family sharing a moment together",caption:"For a future built together."}].map(photo => (
        <figure key={photo.src}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photo.src} alt={photo.alt} loading="lazy" width={900} height={600} />
          <figcaption>{photo.caption}</figcaption>
        </figure>
      ))}
    </section>
    <section className="agency-section agency-wrap" aria-labelledby="uses-heading"><div className="agency-section-heading"><div><p className="agency-eyebrow">ONE POLICY, MANY PURPOSES</p><h2 id="uses-heading">What life insurance can do for you.</h2></div><p>Start with the job you want the coverage to do. Mortgage protection is one of those jobs. Availability, benefits, and cost depend on the policy and the carrier’s approval.</p></div><div className="agency-cards">{uses.map(({icon: Icon,title,text,href,topic})=><Link className="agency-card" href={href} key={title}><CoveragePhoto topic={topic} /><Icon size={30} strokeWidth={1.4}/><h3>{title}</h3><p>{text}</p><span className="agency-card-link">Learn the essentials <ArrowUpRight size={18}/></span></Link>)}</div><p className="agency-small" style={{marginTop:"28px"}}>Illustrated growth or income is illustrative, not a guarantee. Pricing and coverage are subject to approval by the carrier.</p></section>

    <ReviewList items={siteConfig.reviews} title="What clients have shared" />

    <section id="carriers" className="agency-section agency-wrap" aria-labelledby="carrier-heading"><div className="agency-section-heading"><div><p className="agency-eyebrow">OUR CARRIER NETWORK</p><h2 id="carrier-heading">Trusted carriers.<br />More choices for your family.</h2></div><p>I work with a network of established insurance companies to help you compare options and choose protection that fits your needs, priorities, and budget.</p></div><CarrierStrip /><p className="agency-small" style={{marginTop:"24px"}}>Carrier and product availability varies by state, eligibility, and current appointments. Financial strength ratings can change and are not a guarantee of policy performance. Your policy’s benefits and guarantees are backed by the issuing insurer.</p><Link href="/quote" className="agency-button" style={{marginTop:"24px"}}>Compare your coverage options <ArrowUpRight size={18}/></Link></section>
    <section className="agency-about"><div className="agency-wrap agency-split"><div><p className="agency-eyebrow">MEET YOUR BROKER</p><h2>A conversation first.<br />A policy second.</h2><p className="agency-lead">I’m Pio Carrillo. As a husband and father, I understand why protecting your family starts with understanding their needs.</p><p>I help you compare coverage from multiple insurance companies, explain the tradeoffs, and find an approach that fits your budget. We’ll talk through what a policy does, what it costs, and what to expect over time.</p><Link className="agency-text-link" href="/quote">Let’s start a conversation →</Link></div><div className="agency-steps">{[["01","Tell me what matters","Your family, mortgage, budget, and plans for the future."],["02","Understand your options","Compare coverage, premiums, benefits, and limitations."],["03","Choose with confidence","Apply when you’re ready. Coverage is subject to carrier approval."]].map(([n,t,d])=><div key={n}><span>{n}</span><div><h3>{t}</h3><p>{d}</p></div></div>)}</div></div></section>
    <section className="agency-section agency-wrap agency-learning-banner"><div><p className="agency-eyebrow">THE LEARNING CENTER</p><h2>Good decisions begin<br />with good questions.</h2><p>Life insurance. Final expense. Living benefits. Retirement.<br />Explore ten guides, with the details that count.</p></div><Link href="/learn" className="agency-button">Visit the Learning Center <ArrowUpRight size={18}/></Link></section>
    <section className="agency-cta"><div className="agency-wrap"><p className="agency-eyebrow">YOUR NEXT CHAPTER STARTS HERE</p><h2>Let’s make a plan<br />for the people you love.</h2><div className="agency-actions"><Link href="/quote" className="agency-button">Get a quote <ArrowUpRight size={18}/></Link><a href="tel:2108705200">Call (210) 870-5200</a></div><LicenseLine /></div></section>
  </main>;
}
