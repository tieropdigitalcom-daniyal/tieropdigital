import type { CSSProperties } from "react";
import { imageUrl, type PortfolioCategory, type PortfolioProject } from "@/lib/portfolio";

type Variant = "shop" | "site" | "app" | "game" | "ai" | "video";

const variants: Record<PortfolioCategory, Variant> = {
  Shopify: "shop", WordPress: "site", Webflow: "site", Websites: "site",
  "Web apps": "app", Games: "game", "AI & automation": "ai", "Brand & video": "video",
};

const ctas: Record<Variant, string> = { shop: "Shop now", site: "Get started", app: "Dashboard", game: "Play now", ai: "Automate", video: "Watch film" };

function domain(project: PortfolioProject) {
  if (project.url && project.status === "live") return new URL(project.url).hostname.replace(/^www\./, "");
  return `${project.slug.replace(/-/g, "").slice(0, 16)}.com`;
}

/**
 * A lightweight, code-drawn screen of the project (browser chrome + layout for its platform).
 * Pure HTML/CSS: no extra screenshots to download, sharp at any size.
 */
export function SiteMock({ project, className = "" }: { project: PortfolioProject; className?: string }) {
  const variant = variants[project.category];
  const brand = project.name.split(":")[0];
  const hero = project.gallery[0] ?? project.cover;
  const thumb = project.gallery[1] ?? project.cover;
  const img = (src: string, width: number, extra = "") => <img className={`sm-img ${extra}`} src={imageUrl(src, width)} alt="" width={width} height={Math.round(width * .66)} loading="lazy" decoding="async" referrerPolicy="no-referrer" />;
  const style = { "--pf-accent": project.accent } as CSSProperties;

  return <span className={`sm sm--${variant} ${className}`} style={style} aria-hidden="true">
    <span className="sm-bar"><i /><i /><i /><span className="sm-url">{domain(project)}</span></span>
    <span className="sm-screen">
      <span className="sm-nav"><b>{brand}</b><span className="sm-links"><i /><i /><i /></span>{variant === "shop" ? <span className="sm-cart">2</span> : <span className="sm-pill">{ctas[variant]}</span>}</span>

      {variant === "shop" && <>
        <span className="sm-hero">{img(hero.src, 520)}<span className="sm-hero-copy"><span className="sm-kicker">New season</span><b>{project.tagline.split(/[,.]/)[0]}</b><span className="sm-btn">{ctas.shop}</span></span></span>
        <span className="sm-products">{["left", "center", "right"].map((position, index) => <span className="sm-product" key={position}><span className="sm-thumb">{img(thumb.src, 240, `sm-pos-${position}`)}</span><i /><em>${[89, 129, 64][index]}</em></span>)}</span>
      </>}

      {variant === "site" && <>
        <span className="sm-banner">{img(hero.src, 560)}<span className="sm-banner-copy"><b>{project.tagline.split(/[,.]/)[0]}</b><span className="sm-btn">{ctas.site}</span></span></span>
        <span className="sm-cols"><span><i /><i /><i /></span><span><i /><i /><i /></span><span><i /><i /><i /></span></span>
      </>}

      {variant === "app" && <span className="sm-app">
        <span className="sm-side"><i /><i /><i /><i /><i /></span>
        <span className="sm-main">
          <span className="sm-kpis">{["+24%", "1.8k", "98%"].map(value => <span key={value}><em>{value}</em><i /></span>)}</span>
          <span className="sm-chart">{[38, 54, 46, 70, 62, 84, 76, 92].map((height, index) => <i key={index} style={{ height: `${height}%` } as CSSProperties} />)}</span>
        </span>
      </span>}

      {variant === "game" && <span className="sm-game">
        {img(hero.src, 560)}
        <span className="sm-hud"><span className="sm-health"><i /></span><span className="sm-map" /></span>
        <span className="sm-btn sm-play">{ctas.game}</span>
      </span>}

      {variant === "ai" && <span className="sm-ai">
        <span className="sm-chat">
          <span className="sm-msg sm-msg--in"><span className="sm-avatar">{img(hero.src, 96)}</span><i /></span>
          <span className="sm-msg sm-msg--out"><i /></span>
          <span className="sm-msg sm-msg--in"><span className="sm-avatar">{img(hero.src, 96)}</span><i /></span>
        </span>
        <span className="sm-flow"><span>Trigger</span><i /><span>AI</span><i /><span>Done</span></span>
      </span>}

      {variant === "video" && <span className="sm-video">
        {img(hero.src, 560)}
        <span className="sm-playbtn" />
        <span className="sm-timeline"><i /></span>
      </span>}
    </span>
  </span>;
}
