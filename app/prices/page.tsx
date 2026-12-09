import { pageMetadata } from "@/lib/page-metadata";
import { IdeaForm } from "@/components/idea-form";

export const metadata = pageMetadata("Prices", "Every Tierop Digital project is priced to your budget. Tell us what you need, your budget, your currency and how you can pay, and we will reply with what fits.", "/prices");

/** Prices: no price list. The client tells us their budget, currency and how they can pay. */
export default function PricesPage() {
  return <main id="main" className="pr-page">
    <header className="ob-hero shell">
      <span className="eyebrow">TIEROP DIGITAL / PRICES</span>
      <h1>Prices</h1>
      <p className="pr-intro">Every project is priced to your budget. Tell us what you need, how much you want to spend, in which currency, and how you can pay. We reply within 24 hours with what fits.</p>
    </header>
    <section className="shell pr-section" aria-label="Share your budget">
      <div className="inquiry-panel pr-form"><IdeaForm /></div>
    </section>
  </main>;
}
