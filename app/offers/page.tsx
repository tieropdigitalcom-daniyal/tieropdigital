import type { CSSProperties } from "react";
import Link from "next/link";
import { Arrow } from "@/components/icons";
import { pageMetadata } from "@/lib/page-metadata";
import { WHATSAPP_URL } from "@/lib/content";
import { offers } from "@/lib/offers";
import { OfferArt } from "@/components/offer-art";

export const metadata = pageMetadata("Offers", "Tierop Digital offers in PKR: HeyGen, Google Veo 3 Ultra, StealthWriter, Canva Pro, CapCut Pro, Adobe Creative Cloud, YouTube Premium, Udemy, Coursera, ChatGPT, Gemini, PC games, social growth and NO-FLY spray.", "/offers");

export default function OffersPage() {
  return <main id="main">
    <header className="offers-hero shell">
      <span className="eyebrow">TIEROP DIGITAL / OFFERS</span>
      <h1>Good things,<br /><em>small prices.</em></h1>
      <p>Premium AI, design and video tools, courses, games and social growth — all in one place. Pick an offer and message us on WhatsApp; we reply with the details.</p>
    </header>
    <section className="offers-grid shell" id="packages" aria-label="Current offers">
      {offers.map(offer => <article key={offer.id} className={`offer-card ${offer.hot ? "offer-card--hot" : ""}`} style={{ "--offer-accent": offer.accent } as CSSProperties}>
        <OfferArt icon={offer.icon} image={offer.image} label={offer.name} />
        <span className="offer-tag">{offer.tag}</span>
        <h3>{offer.name}</h3>
        <p>{offer.description}</p>
        <div className="offer-price"><span>PKR</span><strong>{offer.price.toLocaleString("en-PK")}</strong>{offer.regularPrice && <s className="offer-was">{offer.regularPrice.toLocaleString("en-PK")}</s>}</div>
        <span className="offer-unit">{offer.unit}</span>
        {offer.href ? <Link prefetch={false} className="button button-outline" href={offer.href}>View product <Arrow /></Link> : <a className="button button-outline" href={`${WHATSAPP_URL}?text=${encodeURIComponent(offer.message)}`} target="_blank" rel="noopener noreferrer">Get this offer <Arrow /><span className="sr-only"> on WhatsApp (opens in a new tab)</span></a>}
      </article>)}
    </section>
    <p className="offers-note shell">Prices are in Pakistani rupees. Availability and package details are confirmed on WhatsApp before you pay. Looking for a website, store or app instead? <Link prefetch={false} href="/contact" className="cyan">Start a project.</Link></p>
  </main>;
}
