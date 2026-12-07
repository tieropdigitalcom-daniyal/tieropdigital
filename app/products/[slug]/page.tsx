import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { WhatsApp } from "@/components/icons";
import { ProductDescription } from "@/components/product-description";
import { ProductGallery } from "@/components/product-gallery";
import { StructuredData } from "@/components/structured-data";
import { SITE_URL } from "@/lib/content";
import { BRAND, DELIVERY, ORDER_PHONE, ORDER_PHONES, ORDER_WHATSAPP_URL, STORE, TERMS, formatPKR, getProduct, orderMessage, products } from "@/lib/products";

type ProductPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() { return products.map(product => ({ slug: product.slug })); }

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const product = getProduct((await params).slug);
  if (!product) notFound();
  const title = `${product.shortName} by Pestee | Fruit Fly Trap Spray, ${formatPKR(product.price)}`;
  const description = `${product.shortName} by ${product.brand}: sticky glue spray for fruit fly and melon fly. 1 bottle = 1 acre, zero spray on your fruit. Offer ${formatPKR(product.price)} (was ${formatPKR(product.regularPrice)}). Order: ${ORDER_PHONE}.`;
  return {
    title, description, keywords: product.keywords,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: { title, description, type: "website", url: `${SITE_URL}/products/${product.slug}`, siteName: "TIEROP DIGITAL", images: [{ url: product.ogImage, width: 1200, height: 630, alt: `${product.shortName} fruit fly spray offer` }] },
    twitter: { card: "summary_large_image", title, description, images: [product.ogImage] },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const product = getProduct((await params).slug);
  if (!product) notFound();
  const url = `${SITE_URL}/products/${product.slug}`;
  const whatsapp = `${ORDER_WHATSAPP_URL}?text=${encodeURIComponent(orderMessage(product))}`;
  const saving = product.regularPrice - product.price;
  const percent = Math.round((saving / product.regularPrice) * 100);
  
  return <main id="main" className="pd-page">
    <div className="pd-shell shell">
      <nav className="pf-crumbs mono pd-crumbs" aria-label="Breadcrumb"><Link prefetch={false} href="/">HOME</Link><span aria-hidden="true">/</span><Link prefetch={false} href="/products">PRODUCTS</Link><span aria-hidden="true">/</span><span aria-current="page">{product.shortName}</span></nav>

      <section className="pd-hero" aria-labelledby="pd-title">
        <ProductGallery images={product.images.slice(0, 2)} badge={`-${percent}%`} logo={{ src: BRAND.logo, alt: BRAND.name, width: BRAND.logoWidth, height: BRAND.logoHeight }} />
        <div className="pd-buy">
          <span className="mono pd-brand">{product.brand.toUpperCase()}</span>
          <h1 id="pd-title">{product.name}</h1>
          <p className="pd-tagline">{product.tagline}</p>
          <div className="pd-price" aria-label={`Offer price ${formatPKR(product.price)}, regular price ${formatPKR(product.regularPrice)}`}>
            <strong>{formatPKR(product.price)}</strong>
            <s>{formatPKR(product.regularPrice)}</s>
            <span className="pd-save">{percent}% OFF</span>
          </div>
          <p className="pd-offer-note">Per bottle · <span className="pd-instock"><i aria-hidden="true" />In stock</span></p>
          <ul className="pd-points">{product.keyPoints.map(point => <li key={point}>{point}</li>)}</ul>
          <div className="pd-actions">
            <a className="pd-btn pd-btn--whatsapp" href={whatsapp} target="_blank" rel="noopener noreferrer"><WhatsApp />Order Now<span className="sr-only"> on WhatsApp (opens in a new tab)</span></a>
            {ORDER_PHONES.map(phone => <a key={phone.intl} className="pd-btn pd-btn--call" href={`tel:${phone.intl}`}>Call {phone.display}</a>)}
          </div>
          <dl className="pd-facts">
            <div><dt>Delivery</dt><dd>{DELIVERY}</dd></div>
            <div><dt>Coverage</dt><dd>1 bottle = 1 acre</dd></div>
            <div><dt>In store</dt><dd>{STORE.name}, {STORE.city}</dd></div>
          </dl>
        </div>
      </section>

      <ProductDescription details={product.details} />

      <section className="pd-results" aria-labelledby="pd-results-title">
        <div className="pd-section-head"><span className="eyebrow">REAL RESULTS</span><h2 id="pd-results-title">Thousands of flies. <em>One trap.</em></h2></div>
        <div className="pd-results-grid">{product.results.map((image, index) => <figure key={image.src}><img src={image.src} width={image.width} height={image.height} alt={image.alt} loading="lazy" decoding="async" /><figcaption><span className="mono">RESULT 0{index + 1}</span>{["Citrus orchard", "Orange tree", "Close-up of the trap"][index]}</figcaption></figure>)}</div>
      </section>

      {product.reviews.length > 0 && <section className="pd-reviews" aria-labelledby="pd-reviews-title">
        <div className="pd-section-head"><span className="eyebrow">CUSTOMER REVIEWS</span><h2 id="pd-reviews-title">What farmers <em>say.</em></h2></div>
        <div className="pd-review-grid">{product.reviews.map(review => <figure key={review.name + review.place}><blockquote>{review.text}</blockquote><figcaption><strong>{review.name}</strong><span>{review.place} · {review.crop}</span></figcaption></figure>)}</div>
      </section>}

      <section className="pd-faq" aria-labelledby="pd-faq-title">
        <div className="pd-section-head"><span className="eyebrow">FAQ</span><h2 id="pd-faq-title">Frequently asked <em>questions.</em></h2></div>
        <div className="pd-faq-groups">{product.faqGroups.map(group => <div key={group.title} className="pd-faq-group">
          <h3>{group.title}<span lang="ur" dir="rtl">{group.titleUr}</span></h3>
          <div className="faq-list">{group.items.map(item => <details key={item.q}><summary><span className="pd-faq-q">{item.q}<small lang="ur" dir="rtl">{item.qUr}</small></span><span aria-hidden="true">+</span></summary><p>{item.a}</p><p lang="ur" dir="rtl" className="pd-faq-ur">{item.aUr}</p></details>)}</div>
        </div>)}</div>
      </section>

      <section className="pd-terms" aria-labelledby="pd-terms-title">
        <div className="pd-section-head"><span className="eyebrow">TERMS &amp; CONDITIONS</span><h2 id="pd-terms-title">Before you <em>order.</em></h2></div>
        <div className="pd-terms-grid">
          <ol>{TERMS.map(term => <li key={term.en}>{term.en}</li>)}</ol>
          <ol lang="ur" dir="rtl" className="pd-terms-ur" aria-label="شرائط و ضوابط">{TERMS.map(term => <li key={term.ur}>{term.ur}</li>)}</ol>
        </div>
      </section>
    </div>

    <div className="pd-sticky" aria-label="Quick order">
      <div><span className="pd-sticky-tag">MEGA OFFER</span><strong>{formatPKR(product.price)}</strong><s>{formatPKR(product.regularPrice)}</s></div>
      <a className="pd-btn pd-btn--whatsapp" href={whatsapp} target="_blank" rel="noopener noreferrer"><WhatsApp />Order Now</a>
    </div>

    <StructuredData data={{ "@context": "https://schema.org", "@graph": [
      { "@type": "Product", "@id": `${url}#product`, name: product.name, description: product.description, sku: product.sku, brand: { "@type": "Brand", name: product.brand }, image: product.images.slice(0, 2).map(image => `${SITE_URL}${image.src}`), url,
        offers: { "@type": "Offer", url, priceCurrency: "PKR", price: product.price, availability: "https://schema.org/InStock", itemCondition: "https://schema.org/NewCondition", seller: { "@id": `${SITE_URL}/#organization` },
          shippingDetails: { "@type": "OfferShippingDetails", shippingDestination: { "@type": "DefinedRegion", addressCountry: "PK" }, deliveryTime: { "@type": "ShippingDeliveryTime", handlingTime: { "@type": "QuantitativeValue", minValue: 0, maxValue: 2, unitCode: "DAY" }, transitTime: { "@type": "QuantitativeValue", minValue: 1, maxValue: 7, unitCode: "DAY" } } } } },
      { "@type": "FAQPage", mainEntity: product.faqGroups.flatMap(group => group.items).map(item => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })) },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE_URL }, { "@type": "ListItem", position: 2, name: "Products", item: `${SITE_URL}/products` }, { "@type": "ListItem", position: 3, name: product.shortName, item: url }] },
    ] }} />
  </main>;
}
