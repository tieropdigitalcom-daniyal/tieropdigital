import type { CSSProperties } from "react";
import Link from "next/link";
import { Arrow } from "@/components/icons";
import { pageMetadata } from "@/lib/page-metadata";
import { WHATSAPP_URL } from "@/lib/content";
import { offerCategories, offers, type Offer } from "@/lib/offers";
import { OfferArt } from "@/components/offer-art";

export const metadata = pageMetadata("Offers", "Tierop Digital offers in PKR: ChatGPT, Gemini, Google Veo 3 Ultra, HeyGen, StealthWriter, Canva Pro, CapCut Pro, Adobe Creative Cloud, YouTube Premium, Udemy, Coursera, PC games and social growth.", "/offers");

const pkr = (n: number) => n.toLocaleString("en-PK");
const whatsapp = (offer: Offer) => `${WHATSAPP_URL}?text=${encodeURIComponent(offer.message)}`;

function Check() {
  return <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="m3 8.5 3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function OfferCard({ offer }: { offer: Offer }) {
  return <article className={`offer-card ${offer.hot ? "offer-card--hot" : ""}`} style={{ "--offer-accent": offer.accent } as CSSProperties}>
    <OfferArt icon={offer.icon} image={offer.image} logos={offer.logos} mark={offer.mark} label={offer.name} />
    {offer.hot && <span className="offer-hot">Popular</span>}
    <div className="offer-body">
      <span className="offer-tag">{offer.tag}</span>
      <h3>{offer.name}</h3>
      {offer.maker && <span className="offer-maker">{offer.maker}</span>}
      <p>{offer.description}</p>
      <ul className="offer-features">{offer.features.map(f => <li key={f}><Check />{f}</li>)}</ul>
      <div className="offer-foot">
        <div className="offer-price"><span>PKR</span><strong>{pkr(offer.price)}</strong>{offer.regularPrice && <s className="offer-was">{pkr(offer.regularPrice)}</s>}</div>
        <span className="offer-unit">{offer.unit}</span>
      </div>
      <a className="button button-outline" href={whatsapp(offer)} target="_blank" rel="noopener noreferrer">Get this offer <Arrow /><span className="sr-only"> on WhatsApp (opens in a new tab)</span></a>
    </div>
  </article>;
}

export default function OffersPage() {
  return <main id="main">
    <header className="offers-hero shell">
      <span className="eyebrow">TIEROP DIGITAL / OFFERS</span>
      <h1>Premium apps,<br /><em>small prices.</em></h1>
      <p>AI tools, design and video apps, YouTube Premium, online courses, games and social growth — all in one place, priced in rupees. Pick an offer, message us on WhatsApp and we set it up for you.</p>
      <nav className="offers-nav" aria-label="Offer categories">
        {offerCategories.map(c => <a key={c.id} href={`#${c.id}`}>{c.label}<span>{offers.filter(o => o.category === c.id).length}</span></a>)}
      </nav>
    </header>

    {offerCategories.map((c, i) => <section key={c.id} id={c.id} className="offers-group shell" aria-labelledby={`${c.id}-title`}>
      <div className="offers-group-head">
        <span className="offers-group-num">{String(i + 1).padStart(2, "0")}</span>
        <h2 id={`${c.id}-title`}>{c.title}</h2>
        <p>{c.intro}</p>
      </div>
      <div className="offers-grid">{offers.filter(o => o.category === c.id).map(o => <OfferCard key={o.id} offer={o} />)}</div>
    </section>)}

    <section className="offers-steps shell" aria-labelledby="offers-steps-title">
      <h2 id="offers-steps-title">How it <em>works</em></h2>
      <ol>
        <li><strong>Pick an offer</strong><span>Choose the app or package you need from this page.</span></li>
        <li><strong>Message us on WhatsApp</strong><span>Tap “Get this offer” — your message is already written.</span></li>
        <li><strong>We confirm & activate</strong><span>We confirm the plan and price with you, then set it up after payment.</span></li>
      </ol>
    </section>

    <p className="offers-note shell">Prices are in Pakistani rupees. Availability and package details are confirmed on WhatsApp before you pay. App names and logos belong to their owners and are shown only to identify each product. Looking for a website, store or app instead? <Link prefetch={false} href="/contact" className="cyan">Start a project.</Link></p>
  </main>;
}
