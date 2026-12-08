import { reviews } from "@/lib/reviews";

/** Client reviews on the home page: rating, the client's words and their name. */
export function HomeReviews() {
  if (!reviews.length) return null;
  return <section className="rv shell" aria-labelledby="rv-title">
    <div className="home-rail-head rv-head">
      <div><span className="eyebrow">03 / CLIENT REVIEWS</span><h2 id="rv-title">What clients <em>say.</em></h2></div>
    </div>
    <ul className="rv-grid">
      {reviews.map(review => <li key={review.name} className="rv-card">
        <span className="rv-stars" aria-label={`${review.rating} out of 5 stars`}><span aria-hidden="true">{"★".repeat(review.rating)}</span> {review.rating.toFixed(1)}</span>
        <blockquote className="rv-quote"><p>“{review.quote}”</p></blockquote>
        <span className="rv-who"><strong>{review.name}</strong>{(review.source || review.project) && <span>{[review.source, review.project].filter(Boolean).join(" · ")}</span>}</span>
      </li>)}
    </ul>
  </section>;
}
