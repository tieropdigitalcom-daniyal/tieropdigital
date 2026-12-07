import type { Metadata } from "next";
import Link from "next/link";
import { Arrow } from "@/components/icons";
import { PortfolioImage } from "@/components/portfolio-image";
import { PortfolioShowcase } from "@/components/portfolio-showcase";
import { featuredProject, statusLabel } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "Our Work | Portfolio",
  description: "The Tierop Digital portfolio: Shopify stores, WordPress and Webflow websites, web apps, games, AI automations and brand films, including UMT Life, our campus simulator on VIVERSE.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  const featured = featuredProject;
  return <main id="main" className="pf-page">
    <header className="pf-intro shell">
      <div className="pf-intro-top"><span className="eyebrow">TIEROP DIGITAL / OUR WORK</span><span className="mono muted">PORTFOLIO / EDITION {new Date().getFullYear()}</span></div>
      <h1 className="pf-display">Work that <em>earns</em><br />a second look.</h1>
      <div className="pf-intro-bottom">
        <p>Shopify stores, WordPress and Webflow sites, custom web apps, games and AI automations: live client launches, our own games and in-house concept builds. Filter by platform and open any project for the full story.</p>
        <ul className="pf-platforms" aria-label="Platforms we build on">{["Shopify", "WordPress", "Webflow", "Next.js", "Godot", "n8n", "OpenAI"].map(item => <li key={item}>{item}</li>)}</ul>
      </div>
    </header>

    <section className="pf-feature shell" aria-labelledby="pf-feature-title">
      <div className="pf-feature-media">
        <PortfolioImage image={featured.cover} width={1800} sizes="(max-width: 760px) 100vw, 92vw" priority label={featured.name} accent={featured.accent} />
        <span className="pf-feature-shade" aria-hidden="true" />
      </div>
      <div className="pf-feature-copy">
        <span className="pf-feature-badge"><span className="pf-live-dot" aria-hidden="true" />{statusLabel[featured.status]} · HTC VIVERSE</span>
        <span className="mono pf-feature-kicker">FEATURED PROJECT / GAMES</span>
        <h2 id="pf-feature-title">{featured.name}</h2>
        <p>{featured.tagline} {featured.summary.split(". ").slice(1).join(". ")}</p>
        <div className="pf-feature-actions">
          <a className="button button-primary" href={featured.url} target="_blank" rel="noopener noreferrer">{featured.urlLabel} <Arrow /><span className="sr-only"> (opens in a new tab)</span></a>
          <Link prefetch={false} className="button button-text" href={`/work/${featured.slug}`}>Read the case study <Arrow /></Link>
        </div>
        <ul className="pf-feature-tags">{featured.stack.map(item => <li key={item}>{item}</li>)}</ul>
      </div>
    </section>

    <section className="pf-collection shell" aria-label="Full portfolio">
      <PortfolioShowcase />
      <div className="pf-cta">
        <span className="eyebrow">YOUR PROJECT, NEXT</span>
        <h2>Let’s build something<br /><em>worth showing off.</em></h2>
        <Link prefetch={false} href="/contact" className="button button-primary">Start a project <Arrow /></Link>
      </div>
    </section>
  </main>;
}
