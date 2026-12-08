"use client";
import Link from "next/link";
import { useMemo, useState, type CSSProperties } from "react";
import { portfolio, portfolioCategories, statusLabel, type PortfolioFilter, type PortfolioProject } from "@/lib/portfolio";
import { PortfolioImage } from "./portfolio-image";
import { SiteMock } from "./site-mock";
import { Arrow } from "./icons";

const pattern = ["wide", "narrow", "third", "third", "third", "narrow", "wide", "third", "third", "third"] as const;
type Size = typeof pattern[number];
const sizes: Record<Size, string> = { wide: "(max-width: 760px) 100vw, 58vw", narrow: "(max-width: 760px) 100vw, 42vw", third: "(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 33vw" };
const STEP = 10;

/** "All work" mixes platforms so the first screen shows Shopify, WordPress, Webflow, apps, games and AI side by side. */
function mixed(projects: PortfolioProject[]) {
  const groups = portfolioCategories.slice(1).map(category => projects.filter(project => project.category === category));
  const result: PortfolioProject[] = [];
  for (let round = 0; round < projects.length && result.length < projects.length; round++) for (const group of groups) if (group[round]) result.push(group[round]);
  return result;
}

function PortfolioCard({ project, size }: { project: PortfolioProject; size: Size }) {
  return <article className={`pf-card pf-card--${size}`} style={{ "--pf-accent": project.accent } as CSSProperties}>
    <Link prefetch={false} href={`/work/${project.slug}`} className="pf-card-link" aria-label={`${project.name}: view case study`}>
      <span className="pf-card-media">
        <PortfolioImage image={project.cover} width={size === "wide" ? 1400 : 1000} sizes={sizes[size]} label={project.name} accent={project.accent} />
        <span className="pf-card-shade" aria-hidden="true" />
        <span className="pf-card-top"><span className={`pf-status pf-status--${project.status}`}>{statusLabel[project.status]}</span><span className="pf-platform mono">{project.category}</span></span>
        {project.mockup
          ? <span className="pf-card-device" aria-hidden="true"><img src={project.mockup.replace("-1448.", "-720.")} width="720" height="540" alt="" loading="lazy" decoding="async" /></span>
          : <SiteMock project={project} className="pf-card-mock" />}
        <span className="pf-card-hover" aria-hidden="true">View case study <Arrow /></span>
      </span>
      <span className="pf-card-caption">
        <span className="pf-card-meta mono">{project.industry.toUpperCase()}{project.location && <><i /> {project.location.toUpperCase()}</>}</span>
        <strong className="pf-card-title">{project.name}</strong>
        <span className="pf-card-tagline">{project.tagline}</span>
      </span>
    </Link>
  </article>;
}

export function PortfolioShowcase() {
  const [filter, setFilter] = useState<PortfolioFilter>("All work");
  const [limit, setLimit] = useState(STEP);
  const all = useMemo(() => mixed(portfolio), []);
  const matching = filter === "All work" ? all : portfolio.filter(project => project.category === filter);
  const visible = matching.slice(0, limit);
  const choose = (name: PortfolioFilter) => { setFilter(name); setLimit(STEP); };

  return <div className="pf-showcase" id="portfolio">
    <div className="pf-toolbar">
      <div className="pf-filters" role="group" aria-label="Filter the portfolio">{portfolioCategories.map(name => <button key={name} type="button" className="pf-filter" aria-pressed={filter === name} onClick={() => choose(name)}>{name}</button>)}</div>
    </div>
    <div className="pf-grid" aria-live="polite">{visible.map((project, index) => <PortfolioCard key={project.slug} project={project} size={filter === "All work" ? pattern[index % pattern.length] : index % 4 === 0 || index % 4 === 3 ? "wide" : "narrow"} />)}</div>
    {visible.length < matching.length && <div className="pf-more"><button type="button" className="button button-primary" onClick={() => setLimit(value => value + STEP)}>Show more work <Arrow /></button></div>}
    <details className="pf-index">
      <summary><span className="eyebrow">THE COMPLETE INDEX</span><span className="pf-index-title">Browse every project <em>by name.</em></span><span className="pf-index-toggle" aria-hidden="true">+</span></summary>
      <ol className="pf-index-list">{all.map(project => <li key={project.slug} style={{ "--pf-accent": project.accent } as CSSProperties}>
        <Link prefetch={false} href={`/work/${project.slug}`}>
          <span className="pf-index-name">{project.name}</span>
          <span className="pf-index-cell">{project.category}</span>
          <span className="pf-index-cell pf-index-industry">{project.industry}</span>
          <span className={`pf-status pf-status--${project.status}`}>{statusLabel[project.status]}</span>
          <Arrow />
        </Link>
      </li>)}</ol>
    </details>
    <p className="pf-index-note">Concept builds are in-house studies created by the Tierop Digital team to show how we approach a brief. Live websites and playable projects are available to visit.</p>
  </div>;
}
