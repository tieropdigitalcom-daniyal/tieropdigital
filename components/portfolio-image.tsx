"use client";
import { useState, type CSSProperties } from "react";
import { imageSrcSet, imageUrl, type PortfolioImage as Image } from "@/lib/portfolio";
import { ProjectShot } from "./project-shot";

/** Project image (screenshot, game frame or photo) with a graceful, on-brand fallback if it ever fails to load. */
export function PortfolioImage({ image, width = 1200, sizes = "100vw", priority = false, className = "", label, accent }: { image: Image; width?: number; sizes?: string; priority?: boolean; className?: string; label?: string; accent?: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    const initials = (label ?? image.alt).split(/\s+/).filter(Boolean).slice(0, 2).map(word => word[0]?.toUpperCase()).join("");
    return <span className={`pf-image-fallback ${className}`} style={{ "--pf-accent": accent ?? "#00e5d0" } as CSSProperties} role="img" aria-label={image.alt}><span aria-hidden="true">{initials}</span></span>;
  }
  if (image.frame) return <ProjectShot image={image} accent={accent} sizes={sizes} priority={priority} className={className} />;
  return <img className={className} src={imageUrl(image.src, width)} srcSet={image.srcSet ?? imageSrcSet(image.src)} sizes={sizes} alt={image.alt} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} decoding="async" referrerPolicy="no-referrer" onError={() => setFailed(true)} />;
}
