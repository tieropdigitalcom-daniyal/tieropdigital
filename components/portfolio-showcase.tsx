"use client";
import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { portfolio, portfolioCategories, statusLabel, type PortfolioFilter, type PortfolioProject } from "@/lib/portfolio";
import { PortfolioImage } from "./portfolio-image";
import { Arrow } from "./icons";

const pattern = ["wide", "narrow", "third", "third", "third", "narrow", "wide", "third", "third", "third"] as const;
const sizes: Record<typeof pattern[number], string> = { wide: "(max-width: 760px) 100vw, 58vw", narrow: "(max-width: 760px) 100vw, 42vw", third: "(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 33vw" };
const pad = (value: number) => String(value).padStart(2, "0");

function PortfolioCard({ project, number, size }: { project: PortfolioProject; number: number; size: typeof pattern[number] }) {
  return <article className={`pf-card pf-card--${size}`} style={{ "--pf-accent": project.accent } as CSSProperties}>
    <Link prefetch={false} href={`/work/${project.slug}`} className="pf-card-link" aria-label={`${project.name} — view case study`}>
      <span className="pf-card-media">
        <PortfolioImage image={project.cover} width={size === "wide" ? 1400 : 1000} sizes={sizes[size]} label={project.name} accent={project.accent} />
        <span className="pf-card-shade" aria-hidden="true" />
        <span className="pf-card-top"><span className={`pf-status pf-status--${project.status}`}>{statusLabel[project.status]}</span><span className="mono">{pad(number)}</span></span>
        <span className="pf-card-hover" aria-hidden="true">View case study <Arrow /></span>
      </span>
      <span className="pf-card-caption">
        <span className="pf-card-meta mono">{project.category.toUpperCase()} <i /> {project.industry.toUpperCase()}</span>
        <strong className="pf-card-title">{project.name}</strong>
        <span className="pf-card-tagline">{project.tagline}</span>
      </span>
    </Link>
  </article>;
}

export function PortfolioShowcase() {
  const [filter, setFilter] = useState<PortfolioFilter>("All work");
  const visible = portfolio.filter(project => filter === "All work" || project.category === filter);
  return <div className="pf-showcase" id="portfolio">
    <div className="pf-toolbar">
      <div className="pf-filters" role="group" aria-label="Filter the portfolio">{portfolioCategories.map(name => {
        const total = name === "All work" ? portfolio.length : portfolio.filter(project => project.category === name).length;
        return <button key={name} type="button" className="pf-filter" aria-pressed={filter === name} onClick={() => setFilter(name)}>{name}<span>{pad(total)}</span></button>;
      })}</div>
      <span className="mono pf-count" role="status" aria-live="polite">{pad(visible.length)} {visible.length === 1 ? "PROJECT" : "PROJECTS"}</span>
    </div>
    <div className="pf-grid">{visible.map((project, index) => <PortfolioCard key={project.slug} project={project} number={portfolio.indexOf(project) + 1} size={filter === "All work" ? pattern[index % pattern.length] : index % 2 ? "narrow" : "wide"} />)}</div>
    <section className="pf-index" aria-labelledby="pf-index-title">
      <div className="pf-index-head"><span className="eyebrow">THE COMPLETE INDEX</span><h2 id="pf-index-title">Every project, <em>at a glance.</em></h2></div>
      <ol className="pf-index-list">{portfolio.map((project, index) => <li key={project.slug} style={{ "--pf-accent": project.accent } as CSSProperties}>
        <Link prefetch={false} href={`/work/${project.slug}`}>
          <span className="mono pf-index-number">{pad(index + 1)}</span>
          <span className="pf-index-name">{project.name}</span>
          <span className="pf-index-cell">{project.category}</span>
          <span className="pf-index-cell pf-index-industry">{project.industry}</span>
          <span className={`pf-status pf-status--${project.status}`}>{statusLabel[project.status]}</span>
          <Arrow />
        </Link>
      </li>)}</ol>
      <p className="pf-index-note">Concept builds are in-house studies created by the Tierop Digital team to show how we approach a brief. Live websites and playable projects are available to visit.</p>
    </section>
  </div>;
}
