import { pageMetadata } from "@/lib/page-metadata";
import { reviews } from "@/lib/reviews";
import { collaborators } from "@/lib/collaborators";

export const metadata = pageMetadata("Client reviews", "What clients say about working with Tierop Digital: real reviews and ratings.", "/reviews");

/** Real client reviews only. */
export default function ReviewsPage() {
  return <main id="main" className="ob-page">
    <header className="ob-hero shell">
      <span className="eyebrow">TIEROP DIGITAL / REVIEWS</span>
      <h1>Reviews</h1>
    </header>
    <section className="shell rv" aria-label="Client reviews">
      <ul className="rv-grid">
        {reviews.map(review => <li key={review.name} className="rv-card">
          <span className="rv-stars" aria-label={`${review.rating} out of 5 stars`}><span aria-hidden="true">{"★".repeat(review.rating)}</span> {review.rating.toFixed(1)}</span>
          <blockquote className="rv-quote"><p>“{review.quote}”</p></blockquote>
          <span className="rv-who"><strong>{review.name}</strong>{(review.source || review.project) && <span>{[review.source, review.project].filter(Boolean).join(" · ")}</span>}</span>
        </li>)}
      </ul>
    </section>
    <section className="shell rv rv-collab" aria-labelledby="collab-title">
      <header className="rv-head">
        <span className="eyebrow">TIEROP DIGITAL / COLLABORATORS</span>
        <h2 id="collab-title">Collaborators</h2>
      </header>
      <ul className="rv-grid">
        {collaborators.map(item => <li key={item.name} className="rv-card">
          <span className={`rv-logo${item.light ? " rv-logo-light" : ""}`}><img src={item.logo} width={item.logoWidth} height={item.logoHeight} alt={`${item.name} logo`} loading="lazy" decoding="async" /></span>
          <span className="rv-who"><strong>{item.name}</strong><span>{item.place}</span></span>
        </li>)}
      </ul>
    </section>
  </main>;
}
