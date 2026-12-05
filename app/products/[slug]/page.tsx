import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow, WhatsApp } from "@/components/icons";
import { ProductGallery } from "@/components/product-gallery";
import { StructuredData } from "@/components/structured-data";
import { SITE_URL, WHATSAPP_URL } from "@/lib/content";
import { DELIVERY, ORDER_PHONE, ORDER_PHONE_INTL, STORE, formatPKR, getProduct, orderMessage, products } from "@/lib/products";

type ProductPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() { return products.map(product => ({ slug: product.slug })); }

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const product = getProduct((await params).slug);
  if (!product) notFound();
  const title = `${product.shortName} Fruit Fly Trap Spray in Pakistan — ${formatPKR(product.price)}`;
  const description = `${product.shortName} by ${product.brand}: imported sticky glue spray for fruit fly & melon fly. 1 bottle = 1 acre, no spray on your fruit. Offer ${formatPKR(product.price)} (was ${formatPKR(product.regularPrice)}). Order: ${ORDER_PHONE}.`;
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
  const whatsapp = `${WHATSAPP_URL}?text=${encodeURIComponent(orderMessage(product))}`;
  const saving = product.regularPrice - product.price;
  const percent = Math.round((saving / product.regularPrice) * 100);
  const share = `${product.shortName} — ${product.tagline} Offer ${formatPKR(product.price)}. ${url}`;

  return <main id="main" className="pd-page">
    <div className="pd-shell shell">
      <nav className="pf-crumbs mono pd-crumbs" aria-label="Breadcrumb"><Link prefetch={false} href="/">HOME</Link><span aria-hidden="true">/</span><Link prefetch={false} href="/products">PRODUCTS</Link><span aria-hidden="true">/</span><span aria-current="page">{product.shortName}</span></nav>

      <section className="pd-hero" aria-labelledby="pd-title">
        <ProductGallery images={product.images} badge={`-${percent}%`} />
        <div className="pd-buy">
          <div className="pd-tags"><span className="pd-tag pd-tag--stock"><i aria-hidden="true" />In stock</span><span className="pd-tag">{product.origin}</span><span className="pd-tag pd-tag--gold">Pakistan’s first</span></div>
          <span className="mono pd-brand">{product.brand.toUpperCase()}</span>
          <h1 id="pd-title">{product.name}</h1>
          <p className="pd-tagline">{product.tagline}</p>
          <div className="pd-price" aria-label={`Price ${formatPKR(product.price)}, regular price ${formatPKR(product.regularPrice)}`}>
            <strong>{formatPKR(product.price)}</strong>
            <s>{formatPKR(product.regularPrice)}</s>
            <span className="pd-save">Save {formatPKR(saving)}</span>
          </div>
          <p className="pd-offer-note">Limited-time offer price · per bottle</p>
          <ul className="pd-points">{product.keyPoints.map(point => <li key={point}>{point}</li>)}</ul>
          <div className="pd-actions">
            <a className="pd-btn pd-btn--whatsapp" href={whatsapp} target="_blank" rel="noopener noreferrer"><WhatsApp />Order on WhatsApp<span className="sr-only"> (opens in a new tab)</span></a>
            <a className="pd-btn pd-btn--call" href={`tel:${ORDER_PHONE_INTL}`}>Call {ORDER_PHONE}</a>
            <a className="pd-btn pd-btn--pay" href="#pay">Pay with Easypaisa <span aria-hidden="true">↓</span></a>
          </div>
          <dl className="pd-facts">
            <div><dt>Delivery</dt><dd>Delivered {DELIVERY}</dd></div>
            <div><dt>Coverage</dt><dd>1 bottle = 1 acre</dd></div>
            <div><dt>In store</dt><dd>{STORE.name}, {STORE.city}</dd></div>
          </dl>
        </div>
      </section>

      <section className="pd-results" aria-labelledby="pd-results-title">
        <div className="pd-section-head"><span className="eyebrow">REAL RESULTS · NO FILTERS</span><h2 id="pd-results-title">Thousands of flies. <em>One trap.</em></h2><p>These traps came straight from real orchards. Every dot is a fruit fly or melon fly that never reached the fruit.</p></div>
        <div className="pd-results-grid">{product.results.map((image, index) => <figure key={image.src}><img src={image.src} width={image.width} height={image.height} alt={image.alt} loading="lazy" decoding="async" /><figcaption><span className="mono">RESULT 0{index + 1}</span>{index === 0 ? "Citrus orchard — trap after use" : "Orange tree — trap still hanging"}</figcaption></figure>)}</div>
      </section>

      <section className="pd-benefits" aria-labelledby="pd-benefits-title">
        <div className="pd-section-head"><span className="eyebrow">WHY FARMERS CHOOSE NO-FLY</span><h2 id="pd-benefits-title">Protection <em>without the spray.</em></h2><p>{product.description}</p></div>
        <div className="pd-benefit-grid">{product.benefits.map((benefit, index) => <article key={benefit.title}><span className="mono">0{index + 1}</span><h3>{benefit.title}</h3><p>{benefit.text}</p></article>)}</div>
      </section>

      <section className="pd-steps" aria-labelledby="pd-steps-title">
        <div className="pd-section-head"><span className="eyebrow">HOW IT WORKS</span><h2 id="pd-steps-title">Three steps. <em>Clean harvest.</em></h2></div>
        <ol>{product.steps.map((step, index) => <li key={step.title}><span className="pd-step-num">{index + 1}</span><h3>{step.title}</h3><p>{step.text}</p></li>)}</ol>
      </section>

      <section className="pd-order" id="pay" aria-labelledby="pd-order-title">
        <div className="pd-order-copy">
          <span className="eyebrow">HOW TO ORDER</span>
          <h2 id="pd-order-title">Order in <em>two minutes.</em></h2>
          <ol className="pd-order-steps">
            <li><strong>Option 1 — Call or WhatsApp</strong><span>Call or message <a href={`tel:${ORDER_PHONE_INTL}`}>{ORDER_PHONE}</a> and place your order.</span></li>
            <li><strong>Option 2 — Pay first</strong><span>Scan the Easypaisa QR and pay {formatPKR(product.price)}. Then send the payment screenshot with your name, address and phone number on WhatsApp to <a href={whatsapp} target="_blank" rel="noopener noreferrer">{ORDER_PHONE}</a>.</span></li>
            <li><strong>Delivery</strong><span>Your order reaches you {DELIVERY}.</span></li>
          </ol>
          <div className="pd-actions"><a className="pd-btn pd-btn--whatsapp" href={whatsapp} target="_blank" rel="noopener noreferrer"><WhatsApp />Send order on WhatsApp</a><a className="pd-btn pd-btn--call" href={`tel:${ORDER_PHONE_INTL}`}>Call now</a></div>
        </div>
        <figure className="pd-qr">
          <img src="/assets/products/no-fly/easypaisa-qr.png" width="1080" height="1152" alt="Easypaisa QR code to pay Muhammad Qasim Hassan for NO-FLY" loading="lazy" decoding="async" />
          <figcaption><strong>Pay via Easypaisa</strong><span>Account: Muhammad Qasim Hassan</span><span>Amount: {formatPKR(product.price)}</span></figcaption>
        </figure>
      </section>

      <section className="pd-store" aria-labelledby="pd-store-title">
        <div><span className="eyebrow">BUY IN PERSON</span><h2 id="pd-store-title">Available at <em>{STORE.city}.</em></h2></div>
        <address><strong>{STORE.name}</strong>{STORE.address}, {STORE.city}<br />{STORE.region}, {STORE.country}</address>
        <a className="pd-btn pd-btn--outline" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Degree College ${STORE.city}`)}`} target="_blank" rel="noopener noreferrer">Open in Google Maps <Arrow /></a>
      </section>

      <section className="pd-urdu" lang="ur" dir="rtl" aria-labelledby="pd-urdu-title">
        <h2 id="pd-urdu-title">{product.urdu.title}</h2>
        <p>{product.urdu.text}</p>
      </section>

      <section className="pd-ads" aria-labelledby="pd-ads-title">
        <div className="pd-section-head"><span className="eyebrow">SHARE WITH A FARMER</span><h2 id="pd-ads-title">Spread the word.</h2><p>Know someone losing fruit to fruit flies? Share this page or download the posters.</p></div>
        <div className="pd-ad-grid">{product.ads.map(ad => <a key={ad.src} href={ad.src} download className="pd-ad"><img src={ad.src} width={ad.width} height={ad.height} alt={ad.alt} loading="lazy" decoding="async" /><span>Download poster ↓</span></a>)}</div>
        <div className="pd-share">
          <a className="pd-btn pd-btn--whatsapp" href={`https://wa.me/?text=${encodeURIComponent(share)}`} target="_blank" rel="noopener noreferrer"><WhatsApp />Share on WhatsApp</a>
          <a className="pd-btn pd-btn--outline" href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer">Share on Facebook</a>
        </div>
      </section>

      <section className="pd-faq" aria-labelledby="pd-faq-title">
        <div className="pd-section-head"><span className="eyebrow">QUESTIONS</span><h2 id="pd-faq-title">Good to <em>know.</em></h2></div>
        <div className="faq-list">{product.faqs.map(faq => <details key={faq.question}><summary>{faq.question}<span aria-hidden="true">+</span></summary><p>{faq.answer}</p></details>)}</div>
      </section>
    </div>

    <div className="pd-sticky" aria-label="Quick order">
      <div><strong>{formatPKR(product.price)}</strong><s>{formatPKR(product.regularPrice)}</s></div>
      <a className="pd-btn pd-btn--whatsapp" href={whatsapp} target="_blank" rel="noopener noreferrer"><WhatsApp />Order now</a>
    </div>

    <StructuredData data={{ "@context": "https://schema.org", "@graph": [
      { "@type": "Product", "@id": `${url}#product`, name: product.name, description: product.description, sku: product.sku, brand: { "@type": "Brand", name: product.brand }, image: product.images.map(image => `${SITE_URL}${image.src}`), url,
        offers: { "@type": "Offer", url, priceCurrency: "PKR", price: product.price, availability: "https://schema.org/InStock", itemCondition: "https://schema.org/NewCondition", seller: { "@id": `${SITE_URL}/#organization` },
          shippingDetails: { "@type": "OfferShippingDetails", shippingDestination: { "@type": "DefinedRegion", addressCountry: "PK" }, deliveryTime: { "@type": "ShippingDeliveryTime", handlingTime: { "@type": "QuantitativeValue", minValue: 0, maxValue: 2, unitCode: "DAY" }, transitTime: { "@type": "QuantitativeValue", minValue: 1, maxValue: 7, unitCode: "DAY" } } } } },
      { "@type": "FAQPage", mainEntity: product.faqs.map(faq => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE_URL }, { "@type": "ListItem", position: 2, name: "Products", item: `${SITE_URL}/products` }, { "@type": "ListItem", position: 3, name: product.shortName, item: url }] },
    ] }} />
  </main>;
}
