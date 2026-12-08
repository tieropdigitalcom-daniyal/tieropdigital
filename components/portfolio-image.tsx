"use client";
import { useState, type CSSProperties } from "react";
import { imageSrcSet, imageUrl, type PortfolioImage as Image } from "@/lib/portfolio";

/** Project image (screenshot, game frame or photo) with a graceful, on-brand fallback if it ever fails to load. */
export function PortfolioImage({ image, width = 1200, sizes = "100vw", priority = false, className = "", label, accent }: { image: Image; width?: number; sizes?: string; priority?: boolean; className?: string; label?: string; accent?: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    const initials = (label ?? image.alt).split(/\s+/).filter(Boolean).slice(0, 2).map(word => word[0]?.toUpperCase()).join("");
    return <span className={`pf-image-fallback ${className}`} style={{ "--pf-accent": accent ?? "#00e5d0" } as CSSProperties} role="img" aria-label={image.alt}><span aria-hidden="true">{initials}</span></span>;
  }
  const img = <img className={className} src={imageUrl(image.src, width)} srcSet={image.srcSet ?? imageSrcSet(image.src)} sizes={sizes} alt={image.alt} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} decoding="async" referrerPolicy="no-referrer" onError={() => setFailed(true)} />;
  if (!image.mobile) return img;
  // Phones get the site's real phone layout; laptops get the desktop layout.
  return <picture className="pf-pic"><source media="(max-width: 760px)" srcSet={image.mobileSrcSet ?? image.mobile} sizes={sizes} />{img}</picture>;
}
