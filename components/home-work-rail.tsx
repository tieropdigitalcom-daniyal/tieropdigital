import Link from "next/link";
import type { CSSProperties } from "react";
import { getProject, statusLabel, type PortfolioImage as Photo, type PortfolioProject } from "@/lib/portfolio";
import { PortfolioImage } from "./portfolio-image";
import { WorkStack } from "./work-stack";
import { Arrow } from "./icons";

const unsplash = (id: string, alt: string): Photo => ({ src: `https://images.unsplash.com/${id}`, alt });

/** The projects on the home page, each shown with a lifestyle photo of people (no device screenshots). */
const picks: { slug: string; photo?: Photo }[] = [
  { slug: "umt-life-campus-simulator", photo: unsplash("photo-1522202176988-66273c2fd55f", "University students laughing together around a table") },
  { slug: "pearl-lemon-properties" },
  { slug: "rahat-medical" },
  { slug: "solds" },
  { slug: "gujjar-brother-transport" },
  { slug: "r-racer", photo: unsplash("photo-1696476523595-a7d488c4b196", "A man sitting on the hood of a sports car") },
];

/** Home portfolio: full-size project cards that stack on top of each other as you scroll. */
export function HomeWorkRail() {
  const items = picks.map(pick => ({ project: getProject(pick.slug), photo: pick.photo })).filter((item): item is { project: PortfolioProject; photo: Photo | undefined } => !!item.project);
  const total = String(items.length).padStart(2, "0");
  return <section className="ws" id="selected-work" aria-labelledby="ws-title">
    <div className="home-rail-head ws-head shell">
      <div><span className="eyebrow">02 / SELECTED WORK</span><h2 id="ws-title">Selected <em>work.</em></h2></div>
      <Link prefetch={false} href="/work" className="text-link">View all work <Arrow /></Link>
    </div>
    <WorkStack>
      {items.map(({ project, photo }, index) => <article key={project.slug} className="ws-card" style={{ "--i": index, "--pf-accent": project.accent } as CSSProperties}>
        <Link prefetch={false} href={`/work/${project.slug}`} className="ws-link" aria-label={`${project.name}: view case study`}>
          <span className="ws-media"><PortfolioImage image={photo ?? project.cover} width={1800} sizes="(max-width: 760px) 100vw, 1240px" label={project.name} accent={project.accent} /></span>
          <span className="ws-shade" aria-hidden="true" />
          <span className="ws-top"><span className={`pf-status pf-status--${project.status}`}>{statusLabel[project.status]}</span><span className="ws-count mono">{String(index + 1).padStart(2, "0")} / {total}</span></span>
          <span className="ws-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
          <span className="ws-body">
            <span className="ws-meta mono">{project.category.toUpperCase()} · {project.industry.toUpperCase()}</span>
            <strong className="ws-title">{project.name}</strong>
            <span className="ws-tagline">{project.tagline}</span>
            <span className="ws-cta">View case study <Arrow /></span>
          </span>
          <span className="ws-dim" aria-hidden="true" />
        </Link>
      </article>)}
    </WorkStack>
    <div className="ws-end shell"><Link prefetch={false} href="/work" className="button button-primary">See every project <Arrow /></Link></div>
  </section>;
}
