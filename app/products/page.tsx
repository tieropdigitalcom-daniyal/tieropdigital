import Link from "next/link";
import { pageMetadata } from "@/lib/page-metadata";
import { formatPKR, products } from "@/lib/products";

export const metadata = pageMetadata("Products | NO-FLY Fruit Fly Spray by Pestee", "NO-FLY by Pestee Crop Science: the sticky glue spray that traps fruit fly and melon fly. One bottle covers one acre. Offer Rs 6,000.", "/products", ["fruit fly trap Pakistan", "NO-FLY spray", "fruit fly spray price", "Pestee NO-FLY"]);

export default function ProductsPage() {
  return <main id="main" className="pd-page">
    <header className="offers-hero shell">
      <span className="eyebrow">TIEROP DIGITAL / PRODUCTS</span>
      <h1>Products that<br /><em>work in the field.</em></h1>
      <p>Pestee products with real results. Order by call or WhatsApp, delivered within a week.</p>
    </header>
    <section className="pd-list shell" aria-label="Products">
      {products.map(product => <Link prefetch={false} key={product.slug} href={`/products/${product.slug}`} className="pd-card">
        <span className="pd-card-media"><img src={product.images[0].src} width={product.images[0].width} height={product.images[0].height} alt={product.images[0].alt} decoding="async" /><span className="pd-gallery-badge">-{Math.round(((product.regularPrice - product.price) / product.regularPrice) * 100)}%</span></span>
        <span className="pd-card-copy">
          <span className="mono pd-brand">{product.brand.toUpperCase()} · NEW</span>
          <strong>{product.name}</strong>
          <span className="pd-card-tagline">{product.tagline}</span>
          <span className="pd-price"><strong>{formatPKR(product.price)}</strong><s>{formatPKR(product.regularPrice)}</s></span>
          <span className="pd-btn pd-btn--whatsapp">View product</span>
        </span>
      </Link>)}
    </section>
  </main>;
}
