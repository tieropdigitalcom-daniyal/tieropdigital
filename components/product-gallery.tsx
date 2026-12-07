"use client";
import { useState } from "react";
import type { ProductImage } from "@/lib/products";

type Logo = { src: string; alt: string; width: number; height: number };

export function ProductGallery({ images, badge, logo }: { images: ProductImage[]; badge?: string; logo?: Logo }) {
  const [active, setActive] = useState(0);
  const current = images[active] ?? images[0];
  return <div className="pd-gallery">
    <div className="pd-gallery-main">
      <img key={current.src} src={current.src} width={current.width} height={current.height} alt={current.alt} fetchPriority={active === 0 ? "high" : "auto"} decoding="async" />
      {badge && <span className="pd-gallery-badge">{badge}</span>}
      {logo && <img className="pd-gallery-logo" src={logo.src} width={logo.width} height={logo.height} alt={logo.alt} decoding="async" />}
    </div>
    {images.length > 1 && <div className="pd-thumbs" role="group" aria-label="Product photos">{images.map((image, index) => <button key={image.src} type="button" aria-pressed={active === index} aria-label={`Show photo ${index + 1}: ${image.alt}`} onClick={() => setActive(index)}>
      <img src={image.src} width={image.width} height={image.height} alt="" loading="lazy" decoding="async" />
    </button>)}</div>}
  </div>;
}
