import type { ReactNode } from "react";

/** Artwork for offer cards: the app's official icon on an app-style tile, a product photo, or a category icon. */
export type OfferIcon = "video" | "pen" | "cut" | "palette" | "layers" | "play" | "course" | "spark" | "game" | "heart" | "people";

const s = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const icons: Record<OfferIcon, ReactNode> = {
  video: <g {...s}><rect x="6" y="14" width="34" height="26" rx="5" /><path d="m40 24 12-7v20l-12-7" /><circle cx="18" cy="24" r="4" /><path d="M11 36c2-5 12-5 14 0" /></g>,
  pen: <g {...s}><path d="M14 46 18 34 40 12l8 8-22 22Z" /><path d="m36 16 8 8M18 34l8 8" /><path d="M8 52h22" /></g>,
  cut: <g {...s}><rect x="8" y="12" width="44" height="32" rx="4" /><path d="M8 20h44M8 36h44M16 12v8M26 12v8M36 12v8M46 12v8M16 36v8M26 36v8M36 36v8M46 36v8" /><path d="m26 24 9 4-9 4Z" /></g>,
  palette: <g {...s}><path d="M30 8C17 8 8 17 8 29s9 21 20 21c4 0 5-3 3-6-2-4 1-7 5-7h6c6 0 10-4 10-10C52 16 42 8 30 8Z" /><circle cx="19" cy="26" r="3" /><circle cx="26" cy="17" r="3" /><circle cx="37" cy="17" r="3" /><circle cx="44" cy="26" r="3" /></g>,
  layers: <g {...s}><path d="m30 8 22 12-22 12L8 20Z" /><path d="m8 30 22 12 22-12" /><path d="m8 40 22 12 22-12" /></g>,
  play: <g {...s}><rect x="6" y="12" width="48" height="34" rx="10" /><path d="m25 21 13 8-13 8Z" /><path d="M20 52h20" /></g>,
  course: <g {...s}><path d="m30 10 24 11-24 11L6 21Z" /><path d="M16 26v12c0 4 6 8 14 8s14-4 14-8V26" /><path d="M54 21v14" /></g>,
  spark: <g {...s}><path d="M30 6c2 12 6 16 18 18-12 2-16 6-18 18-2-12-6-16-18-18 12-2 16-6 18-18Z" /><path d="M48 40c1 5 3 7 8 8-5 1-7 3-8 8-1-5-3-7-8-8 5-1 7-3 8-8Z" /></g>,
  game: <g {...s}><path d="M18 18h24c7 0 12 6 12 14v6c0 6-6 9-10 4l-5-5H21l-5 5c-4 5-10 2-10-4v-6c0-8 5-14 12-14Z" /><path d="M18 26v8M14 30h8" /><circle cx="40" cy="27" r="1.5" /><circle cx="45" cy="32" r="1.5" /></g>,
  heart: <g {...s}><path d="M30 50S8 37 8 22c0-7 5-12 11-12 5 0 9 3 11 7 2-4 6-7 11-7 6 0 11 5 11 12 0 15-22 28-22 28Z" /></g>,
  people: <g {...s}><circle cx="22" cy="20" r="7" /><path d="M8 48c0-9 6-15 14-15s14 6 14 15" /><circle cx="42" cy="22" r="6" /><path d="M38 34c8-1 14 5 14 13" /></g>,
};

type ArtProps = { icon?: OfferIcon; image?: string; logos?: string[]; mark?: string; label: string };

export function OfferArt({ icon, image, logos, mark, label }: ArtProps) {
  if (image) return <div className="offer-art offer-art--photo"><img src={image} alt={label} loading="lazy" decoding="async" /></div>;
  if (logos?.length) return <div className={`offer-art offer-art--logo ${logos.length > 1 ? "offer-art--multi" : ""}`}>
    {logos.map((src, i) => <span key={src} className="offer-app-tile"><img src={src} alt={i === 0 ? `${label} logo` : ""} width="64" height="64" loading="lazy" decoding="async" /></span>)}
  </div>;
  if (mark) return <div className="offer-art offer-art--logo" aria-hidden="true"><span className="offer-app-tile offer-app-tile--mark">{mark}</span></div>;
  return <div className="offer-art offer-art--logo" aria-hidden="true">
    <span className="offer-app-tile offer-app-tile--icon"><svg viewBox="0 0 60 60" width="56" height="56">{icons[icon ?? "spark"]}</svg></span>
  </div>;
}

/** Small app-icon tile for compact offer cards. */
export function OfferLogo({ icon, logos, mark, label }: Omit<ArtProps, "image">) {
  if (logos?.length) return <span className={`ob-logo ${logos.length > 1 ? "ob-logo--multi" : ""}`}>
    {logos.map((src, i) => <img key={src} src={src} alt={i === 0 ? `${label} logo` : ""} width="40" height="40" loading="lazy" decoding="async" />)}
  </span>;
  if (mark) return <span className="ob-logo ob-logo--mark" aria-hidden="true">{mark}</span>;
  return <span className="ob-logo ob-logo--icon" aria-hidden="true"><svg viewBox="0 0 60 60" width="34" height="34">{icons[icon ?? "spark"]}</svg></span>;
}
