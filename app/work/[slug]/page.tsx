import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { notFound } from "next/navigation";
import { Arrow } from "@/components/icons";
import { PortfolioImage } from "@/components/portfolio-image";
import { SiteMock } from "@/components/site-mock";
import { getProject, imageUrl, portfolio, statusLabel } from "@/lib/portfolio";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return portfolio.map(project => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) notFound();
  return {
    title: project.name,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: `${project.name} | TIEROP DIGITAL`,
      description: project.tagline,
      url: `/work/${project.slug}`,
      images: [{ url: imageUrl(project.cover.src, 1400), alt: project.cover.alt }],
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const index = portfolio.indexOf(project);
  const next = portfolio[(index + 1) % portfolio.length];
  const style = { "--pf-accent": project.accent } as CSSProperties;

  return <main id="main" className="pf-case" style={style}>
    <section className="pf-case-hero" aria-labelledby="pf-case-title">
      <div className="pf-case-hero-media"><PortfolioImage image={project.cover} width={2000} sizes="100vw" priority label={project.name} accent={project.accent} /></div>
      <span className="pf-case-hero-shade" aria-hidden="true" />
      <div className="pf-case-hero-copy shell">
        <nav className="pf-crumbs mono" aria-label="Breadcrumb"><Link prefetch={false} href="/work">OUR WORK</Link><span aria-hidden="true">/</span><span aria-current="page">{project.category.toUpperCase()}</span></nav>
        <span className={`pf-status pf-status--${project.status}`}>{statusLabel[project.status]}</span>
        <h1 id="pf-case-title" className="pf-display">{project.name}</h1>
        <p>{project.tagline}</p>
      </div>
    </section>

    <section className="pf-case-meta shell" aria-label="Project details">
      <dl>
        <div><dt className="mono">SECTOR</dt><dd>{project.industry}</dd></div>
        <div><dt className="mono">MARKET</dt><dd>{project.location}</dd></div>
        <div><dt className="mono">SERVICES</dt><dd>{project.services.join(", ")}</dd></div>
        <div><dt className="mono">YEAR</dt><dd>{project.year}</dd></div>
      </dl>
      {project.url && <a className="button button-primary" href={project.url} target="_blank" rel="noopener noreferrer">{project.urlLabel ?? "Visit project"} <Arrow /><span className="sr-only"> (opens in a new tab)</span></a>}
    </section>

    <section className="pf-case-story shell">
      <div className="pf-case-lead"><span className="eyebrow">OVERVIEW</span><p>{project.summary}</p></div>
      <div className="pf-case-columns">
        <div><span className="mono">01 / THE BRIEF</span><h2>The challenge</h2><p>{project.challenge}</p></div>
        <div><span className="mono">02 / OUR ANSWER</span><h2>The approach</h2><p>{project.approach}</p></div>
      </div>
    </section>

    <section className="pf-case-gallery shell" aria-label={`${project.name} gallery`}>
      {project.gallery.map((image, position) => <figure key={image.src} className={position === 0 ? "is-large" : ""}><PortfolioImage image={image} width={1400} sizes="(max-width: 760px) 100vw, 60vw" label={project.name} accent={project.accent} /></figure>)}
      {!project.mockup && <figure className="pf-case-mockup pf-case-screen"><SiteMock project={project} /><figcaption className="mono">{project.category.toUpperCase()} / {project.status === "concept" ? "CONCEPT SCREEN" : "PROJECT SCREEN"}</figcaption></figure>}
      {project.mockup && <figure className="pf-case-mockup"><img src={project.mockup} width="1448" height="1086" alt={`${project.name} website on desktop, tablet and mobile`} loading="lazy" decoding="async" /><figcaption className="mono">THE LIVE WEBSITE / DESKTOP, TABLET & MOBILE</figcaption></figure>}
    </section>

    <section className="pf-case-highlights shell" aria-labelledby="pf-highlights-title">
      <div><span className="eyebrow">WHAT WE DELIVERED</span><h2 id="pf-highlights-title">Inside the <em>build.</em></h2></div>
      <ol>{project.highlights.map((item, position) => <li key={item}><span className="mono">{String(position + 1).padStart(2, "0")}</span>{item}</li>)}</ol>
      {project.stack.length > 0 && <ul className="pf-feature-tags">{project.stack.map(item => <li key={item}>{item}</li>)}</ul>}
    </section>

    {project.status === "concept" && <p className="pf-case-note shell">This is a Tierop Digital concept build: an in-house study showing how we would approach this kind of brief. Want something like it for your brand? <Link prefetch={false} href="/contact">Let’s talk.</Link></p>}

    <Link prefetch={false} href={`/work/${next.slug}`} className="pf-next shell" style={{ "--pf-accent": next.accent } as CSSProperties}>
      <span className="eyebrow">NEXT PROJECT</span>
      <span className="pf-next-title">{next.name}</span>
      <span className="pf-next-arrow"><Arrow /></span>
    </Link>
  </main>;
}
