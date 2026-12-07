import Link from "next/link";
import { pageMetadata } from "@/lib/page-metadata";
import { BRAND, formatPKR, products } from "@/lib/products";

export const metadata = pageMetadata("Products | NO-FLY Fruit Fly Spray by Pestee", "NO-FLY by Pestee Crop Science: the sticky glue spray that traps fruit fly and melon fly. One bottle covers one acre. Offer Rs 6,000.", "/products", ["fruit fly trap Pakistan", "NO-FLY spray", "fruit fly spray price", "Pestee NO-FLY"]);

export default function ProductsPage() {
  return <main id="main" className="pd-page pd-shop">
    <div className="shell">
      <h1 className="pd-shop-title eyebrow">PRODUCTS</h1>
      <section className="pd-list" aria-label="Products">
        {products.map(product => {
          const percent = Math.round(((product.regularPrice - product.price) / product.regularPrice) * 100);
          return <Link prefetch={false} key={product.slug} href={`/products/${product.slug}`} className="pd-card">
            <span className="pd-card-media">
              <img src={product.images[0].src} width={product.images[0].width} height={product.images[0].height} alt={product.images[0].alt} decoding="async" />
              <span className="pd-gallery-badge">-{percent}%</span>
              <img className="pd-gallery-logo" src={BRAND.logo} width={BRAND.logoWidth} height={BRAND.logoHeight} alt={BRAND.name} decoding="async" />
            </span>
            <span className="pd-card-copy">
              <strong>{product.shortName}</strong>
              <span className="pd-card-tagline">Fruit fly sticky glue spray</span>
              <span className="pd-price"><strong>{formatPKR(product.price)}</strong><s>{formatPKR(product.regularPrice)}</s></span>
              <span className="pd-btn pd-btn--whatsapp">View product</span>
            </span>
          </Link>;
        })}
      </section>
    </div>
  </main>;
}
