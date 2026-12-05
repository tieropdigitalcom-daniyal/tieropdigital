import type { Metadata } from "next";
import Link from "next/link";
import { Arrow } from "@/components/icons";
import { PortfolioImage } from "@/components/portfolio-image";
import { PortfolioShowcase } from "@/components/portfolio-showcase";
import { featuredProject, portfolio, statusLabel } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "Our Work — Portfolio",
  description: "The Tierop Digital portfolio: Shopify stores, websites, web apps, AI systems, games and brand films — including UMT Life, our campus simulator on VIVERSE.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  const featured = featuredProject;
  const live = portfolio.filter(project => project.status !== "concept").length;
  const disciplines = new Set(portfolio.map(project => project.category)).size;
  return <main id="main" className="pf-page">
    <header className="pf-intro shell">
      <div className="pf-intro-top"><span className="eyebrow">TIEROP DIGITAL / OUR WORK</span><span className="mono muted">PORTFOLIO — EDITION {new Date().getFullYear()}</span></div>
      <h1 className="pf-display">Work that <em>earns</em><br />a second look.</h1>
      <div className="pf-intro-bottom">
        <p>Storefronts for fashion houses, platforms for ambitious teams, AI that quietly does the busywork — and a whole university campus you can play in your browser. Scroll the full portfolio below.</p>
        <dl className="pf-stats">
          <div><dt className="mono">PROJECTS</dt><dd>{portfolio.length}</dd></div>
          <div><dt className="mono">LIVE & PLAYABLE</dt><dd>{String(live).padStart(2, "0")}</dd></div>
          <div><dt className="mono">DISCIPLINES</dt><dd>{String(disciplines).padStart(2, "0")}</dd></div>
        </dl>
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
