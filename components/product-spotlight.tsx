import Link from "next/link";
import { formatPKR, products } from "@/lib/products";

/** Home-page banner for the newest product. */
export function ProductSpotlight() {
  const product = products[0];
  if (!product) return null;
  return <section className="pd-spot shell" aria-labelledby="pd-spot-title">
    <Link prefetch={false} href={`/products/${product.slug}`} className="pd-spot-card">
      <span className="pd-spot-media"><img src={product.images[0].src} width={product.images[0].width} height={product.images[0].height} alt={product.images[0].alt} loading="lazy" decoding="async" /></span>
      <span className="pd-spot-media pd-spot-result"><img src={product.results[1].src} width={product.results[1].width} height={product.results[1].height} alt={product.results[1].alt} loading="lazy" decoding="async" /></span>
      <span className="pd-spot-copy">
        <span className="pd-tag pd-tag--gold">New product · Pakistan’s first</span>
        <strong id="pd-spot-title">Say no to fruit flies — <em>no spray on your fruit.</em></strong>
        <span className="pd-spot-text">{product.shortName} sticky glue spray. One bottle protects a full acre.</span>
        <span className="pd-price"><strong>{formatPKR(product.price)}</strong><s>{formatPKR(product.regularPrice)}</s></span>
        <span className="pd-btn pd-btn--whatsapp">Shop {product.shortName} →</span>
      </span>
    </Link>
  </section>;
}
