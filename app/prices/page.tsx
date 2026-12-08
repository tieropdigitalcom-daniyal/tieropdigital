import Link from "next/link";
import type { CSSProperties } from "react";
import { pageMetadata } from "@/lib/page-metadata";
import { budgetServices, pricePlans } from "@/lib/prices";
import { Arrow } from "@/components/icons";

export const metadata = pageMetadata("Prices", "Tierop Digital prices: websites from $100 and game development packages from $1,500. For web apps, Shopify, AI, branding, video and SEO, tell us your budget.", "/prices");

const ideaLink = (need: string) => `/contact?need=${encodeURIComponent(need)}#share-idea`;

export default function PricesPage() {
  return <main id="main" className="pr-page">
    <header className="ob-hero shell">
      <span className="eyebrow">TIEROP DIGITAL / PRICES</span>
      <h1>Prices</h1>
      <p className="pr-intro">Clear starting prices. Every project starts with a free call, then a written plan and quote before any work begins.</p>
    </header>
    <section className="shell pr-section" aria-label="Starting prices">
      <ul className="pr-grid">
        {pricePlans.map(plan => <li key={plan.id} className={`pr-card${plan.featured ? " pr-card--featured" : ""}`} style={{ "--pr-accent": plan.accent } as CSSProperties}>
          {plan.featured && <span className="pr-badge mono">MOST ASKED</span>}
          <h2>{plan.name}</h2>
          <p className="pr-price">{plan.from ? <><span className="pr-from">Starting from</span><strong>{plan.from}</strong></> : <><span className="pr-from">Price</span><strong className="pr-budget">Your budget</strong></>}</p>
          <p className="pr-summary">{plan.summary}</p>
          <ul className="pr-points">{plan.points.map(point => <li key={point}>{point}</li>)}</ul>
          <Link prefetch={false} className="button button-primary pr-cta" href={ideaLink(plan.need)}>{plan.cta} <Arrow /></Link>
        </li>)}
      </ul>
      <div className="pr-budget-box">
        <div><span className="eyebrow">PRICED TO YOUR BUDGET</span><h2>Not sure what it should cost?</h2><p>Tell us what you want to build and the budget you have in mind. We will reply within 24 hours with what we can deliver for it.</p></div>
        <ul className="pr-chips">{budgetServices.map(name => <li key={name}>{name}</li>)}</ul>
        <Link prefetch={false} className="button button-outline" href={ideaLink("Something else")}>Share my budget <Arrow /></Link>
      </div>
      <p className="pr-note">All prices are in US dollars and are starting prices. Your final price is agreed in writing before work starts.</p>
    </section>
  </main>;
}
