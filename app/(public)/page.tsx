import CarrierStrip from "@/components/CarrierStrip";
import CoveragePhoto from "@/components/CoveragePhoto";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck, House, ChartNoAxesCombined, Landmark, CircleCheck, HeartHandshake, Flower2, HeartPulse, BriefcaseMedical, Sunset, Wallet } from "lucide-react";
import { BookingLink, BrokerBio, GoogleProfileLink, LicenseLine, ReviewList } from "@/components/SitePieces";
import { hreflang, pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";

export const metadata = pageMetadata({
  title: "Mortgage Protection in San Antonio, Texas | The Carrillo Agency",
  description: "Mortgage protection and life insurance guidance for homeowners in San Antonio, Texas. Talk with Pio Carrillo. Pricing and coverage are subject to approval by the carrier.",
  path: "/",
  languages: hreflang.home,
});

const topics = [
  { icon: HeartHandshake, title: "Look after your people", text: "Compare term life and permanent life insurance for the people who depend on you.", href: "/learn#life-insurance", tag: "Life insurance" },
  { icon: Flower2, title: "Leave a little peace of mind", text: "Explore coverage that can help loved ones manage funeral expenses and final bills.", href: "/learn#final-expense", tag: "Final expense" },
  { icon: House, title: "Protect your home", text: "Understand how life insurance can help your family keep up with the mortgage.", href: "/coverage/mortgage-protection", tag: "Mortgage protection" },
  { icon: ChartNoAxesCombined, title: "Plan beyond today", text: "Explore indexed universal life, from coverage to cash value and policy costs.", href: "/learn#iul", tag: "Indexed universal life" },
  { icon: Landmark, title: "Understand your options", text: "Learn how participating whole life and policy loans can fit into a longer-term plan.", href: "/learn#infinite-banking", tag: "Whole life & banking" },
  { icon: Wallet, title: "Build a debt repayment plan", text: "Understand the role, costs, and limits of using participating whole life alongside debt repayment.", href: "/learn#whole-life-debt", tag: "Debt repayment" },
  { icon: BriefcaseMedical, title: "Protect your paycheck", text: "Learn how disability income coverage can help when a covered illness or injury keeps you from working.", href: "/learn#disability", tag: "Disability protection" },
  { icon: HeartPulse, title: "Make room for recovery", text: "Understand critical illness coverage and how it differs from life insurance living benefit riders.", href: "/learn#critical-illness", tag: "Critical illness" },
  { icon: Sunset, title: "Look ahead with clarity", text: "Explore annuity basics, retirement income options, and the details to check before committing.", href: "/retirement", tag: "Retirement solutions" },
];

export default function Home() {
  return <main className="agency-home" id="main-content">
    <section className="agency-hero"><div className="agency-wrap agency-split">
      <div>
        <h1>Mortgage protection for homeowners in <em>San Antonio, Texas.</em></h1>
        <p className="agency-lead">Your family. Your home. Your next chapter. Get clear guidance on coverage that can help the people you love keep up with the mortgage.</p>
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
    <section className="agency-section agency-wrap"><div className="agency-section-heading"><div><p className="agency-eyebrow">START WITH WHAT MATTERS</p><h2>A little clarity for San Antonio, Texas.<br />A more confident next step.</h2></div><p>You don’t need to know every insurance term. Start with your goals, explore the possibilities, and ask the questions that matter.</p></div><div className="agency-cards">{topics.map(({icon: Icon,title,text,href,tag})=><Link className="agency-card" href={href} key={title}><CoveragePhoto topic={href.split("#")[1] || href.split("/").filter(Boolean).pop() || ""} /><Icon size={30} strokeWidth={1.4}/><p className="agency-eyebrow">{tag}</p><h3>{title}</h3><p>{text}</p><span className="agency-card-link">Learn the essentials <ArrowUpRight size={18}/></span></Link>)}</div></section>

    <ReviewList items={siteConfig.reviews} title="What clients have shared" />

    <section id="carriers" className="agency-section agency-wrap" aria-labelledby="carrier-heading"><div className="agency-section-heading"><div><p className="agency-eyebrow">OUR CARRIER NETWORK</p><h2 id="carrier-heading">Trusted carriers.<br />More choices for your family.</h2></div><p>I work with a network of established insurance companies to help you compare options and choose protection that fits your needs, priorities, and budget.</p></div><CarrierStrip /><p className="agency-small" style={{marginTop:"24px"}}>Carrier and product availability varies by state, eligibility, and current appointments. Financial strength ratings can change and are not a guarantee of policy performance. Your policy’s benefits and guarantees are backed by the issuing insurer.</p><Link href="/quote" className="agency-button" style={{marginTop:"24px"}}>Compare your coverage options <ArrowUpRight size={18}/></Link></section>
    <section className="agency-about"><div className="agency-wrap agency-split"><div><p className="agency-eyebrow">MEET YOUR BROKER</p><h2>A conversation first.<br />A policy second.</h2><p className="agency-lead">I’m Pio Carrillo. As a husband and father, I understand why protecting your family starts with understanding their needs.</p><p>I help you compare coverage from multiple insurance companies, explain the tradeoffs, and find an approach that fits your budget. We’ll talk through what a policy does, what it costs, and what to expect over time.</p><Link className="agency-text-link" href="/quote">Let’s start a conversation →</Link></div><div className="agency-steps">{[["01","Tell me what matters","Your family, mortgage, budget, and plans for the future."],["02","Understand your options","Compare coverage, premiums, benefits, and limitations."],["03","Choose with confidence","Apply when you’re ready. Coverage is subject to carrier approval."]].map(([n,t,d])=><div key={n}><span>{n}</span><div><h3>{t}</h3><p>{d}</p></div></div>)}</div></div></section>
    <section className="agency-section agency-wrap agency-learning-banner"><div><p className="agency-eyebrow">THE LEARNING CENTER</p><h2>Good decisions begin<br />with good questions.</h2><p>Life insurance. Final expense. Living benefits. Retirement.<br />Explore ten guides, with the details that count.</p></div><Link href="/learn" className="agency-button">Visit the Learning Center <ArrowUpRight size={18}/></Link></section>
    <section className="agency-cta"><div className="agency-wrap"><p className="agency-eyebrow">YOUR NEXT CHAPTER STARTS HERE</p><h2>Let’s make a plan<br />for the people you love.</h2><div className="agency-actions"><Link href="/quote" className="agency-button">Get a quote <ArrowUpRight size={18}/></Link><a href="tel:2108705200">Call (210) 870-5200</a></div><LicenseLine /></div></section>
  </main>;
}
