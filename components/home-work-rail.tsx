import Link from "next/link";
import type { CSSProperties } from "react";
import { getProject, statusLabel, type PortfolioProject } from "@/lib/portfolio";
import { PortfolioImage } from "./portfolio-image";
import { Arrow } from "./icons";

/** Real work first: our playable game and launched client websites. */
const picks = ["umt-life-campus-simulator", "pearl-lemon-properties", "rahat-medical", "r-racer"];

/** A short, image-led preview of the portfolio on the home page. */
export function HomeWorkRail() {
  const projects = picks.map(getProject).filter((project): project is PortfolioProject => !!project);
  return <section className="home-rail shell" aria-labelledby="home-rail-title">
    <div className="home-rail-head">
      <div><span className="eyebrow">03 / RECENT WORK</span><h2 id="home-rail-title">Recent <em>favourites.</em></h2></div>
      <Link prefetch={false} href="/work" className="text-link">View the full portfolio <Arrow /></Link>
    </div>
    <div className="home-rail-grid">{projects.map(project => <Link prefetch={false} key={project.slug} href={`/work/${project.slug}`} className="home-rail-card" style={{ "--pf-accent": project.accent } as CSSProperties}>
      <span className="home-rail-media"><PortfolioImage image={project.cover} width={800} sizes="(max-width: 760px) 80vw, 25vw" label={project.name} accent={project.accent} /><span className={`pf-status pf-status--${project.status}`}>{statusLabel[project.status]}</span></span>
      <span className="mono">{project.category.toUpperCase()} · {project.industry.toUpperCase()}</span>
      <strong>{project.name}</strong>
    </Link>)}</div>
  </section>;
}
