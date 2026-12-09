import type { Metadata } from "next";
import { PortfolioShowcase } from "@/components/portfolio-showcase";
import { WorkCta } from "@/components/work-cta";

export const metadata: Metadata = {
  title: "Our Work | Portfolio",
  description: "The Tierop Digital portfolio: Shopify stores, WordPress and Webflow websites, web apps, games, AI automations and brand films, including UMT Life, our campus simulator on VIVERSE.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return <main id="main" className="ob-page">
    <header className="ob-hero shell">
      <span className="eyebrow">TIEROP DIGITAL / OUR WORK</span>
      <h1>Work</h1>
    </header>
    <section className="shell ob-section" aria-label="All projects">
      <PortfolioShowcase />
    </section>
    <WorkCta />
  </main>;
}
