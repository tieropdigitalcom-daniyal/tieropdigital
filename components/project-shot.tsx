import type { CSSProperties } from "react";
import { imageSrcSet, type PortfolioImage } from "@/lib/portfolio";

type Force = "desktop" | "mobile";

/**
 * A real project screenshot (or game frame) shown whole on a designed stage:
 * an accent glow backdrop and a clean window frame. Sites show their laptop layout
 * on laptops and their phone layout on phones. No device mockups.
 */
export function ProjectShot({ image, accent, sizes = "100vw", priority = false, force, className = "" }: { image: PortfolioImage; accent?: string; sizes?: string; priority?: boolean; force?: Force; className?: string }) {
  const site = image.frame === "site";
  const useMobile = site && !!image.mobile && force !== "desktop";
  const onlyMobile = force === "mobile" && useMobile;
  const desktopSet = image.srcSet ?? imageSrcSet(image.src);
  const img = <img className="shot-img" src={onlyMobile ? image.mobile : image.src} srcSet={onlyMobile ? image.mobileSrcSet : desktopSet} sizes={sizes} alt={image.alt} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} decoding="async" />;
  const mode = force ? `shot-stage--${force}` : "shot-stage--auto";
  return <span className={`shot-stage shot-stage--${site ? "site" : "game"} ${mode} ${className}`} style={accent ? { "--pf-accent": accent } as CSSProperties : undefined}>
    <span className="shot-fit">
      <span className="shot-frame">
        {site && <span className="shot-bar" aria-hidden="true"><i /><i /><i /><span>{image.host}</span></span>}
        {useMobile && !onlyMobile && !force ? <picture className="shot-pic"><source media="(max-width: 760px)" srcSet={image.mobileSrcSet ?? image.mobile} sizes={sizes} />{img}</picture> : img}
      </span>
    </span>
  </span>;
}
