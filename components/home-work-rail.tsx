import Link from "next/link";
import type { CSSProperties } from "react";
import { getProject, statusLabel, type PortfolioProject } from "@/lib/portfolio";
import { PortfolioImage } from "./portfolio-image";
import { WorkGlide } from "./work-glide";
import { Arrow } from "./icons";

/** Real work first: our playable game and launched client websites. */
const picks = ["umt-life-campus-simulator", "pearl-lemon-properties", "rahat-medical", "r-racer"];

/** Home portfolio: pinned while you scroll, the projects glide past one by one. */
export function HomeWorkRail() {
  const projects = picks.map(getProject).filter((project): project is PortfolioProject => !!project);
  const head = <div className="home-rail-head wg-head shell">
    <div><span className="eyebrow">02 / SELECTED WORK</span><h2 id="wg-title">Selected <em>work.</em></h2></div>
    <Link prefetch={false} href="/work" className="text-link">View all work <Arrow /></Link>
  </div>;
  return <WorkGlide head={head}>
    {projects.map((project, index) => <article key={project.slug} className="wg-panel" style={{ "--pf-accent": project.accent } as CSSProperties}>
      <Link prefetch={false} href={`/work/${project.slug}`} className="wg-link" aria-label={`${project.name}: view case study`}>
        <span className="wg-media">
          <PortfolioImage image={project.cover} width={1400} sizes="(max-width: 760px) 84vw, 62vw" label={project.name} accent={project.accent} />
          <span className="wg-shade" aria-hidden="true" />
          <span className={`pf-status pf-status--${project.status}`}>{statusLabel[project.status]}</span>
          {project.mockup && <span className="wg-device" aria-hidden="true"><img src={project.mockup.replace("-1448.", "-720.")} width="720" height="540" alt="" loading="lazy" decoding="async" /></span>}
        </span>
        <span className="wg-caption">
          <span className="wg-index mono">{String(index + 1).padStart(2, "0")}</span>
          <span className="wg-copy">
            <span className="mono">{project.category.toUpperCase()} · {project.industry.toUpperCase()}</span>
            <strong>{project.name}</strong>
            <span className="wg-tagline">{project.tagline}</span>
          </span>
          <span className="wg-go" aria-hidden="true"><Arrow /></span>
        </span>
      </Link>
    </article>)}
    <article className="wg-panel wg-panel--end">
      <Link prefetch={false} href="/work" className="wg-end">
        <span className="eyebrow">THE FULL PORTFOLIO</span>
        <strong>See every <em>project.</em></strong>
        <span className="wg-end-arrow" aria-hidden="true"><Arrow /></span>
      </Link>
    </article>
  </WorkGlide>;
}
