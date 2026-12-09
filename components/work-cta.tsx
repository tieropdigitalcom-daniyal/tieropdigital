import Link from "next/link";

/** After the projects: invite visitors who like the work to ask for something similar. */
export function WorkCta() {
  return <div className="wcta shell">
    <div className="wcta-card">
      <span className="eyebrow">LIKE WHAT YOU SEE?</span>
      <p className="wcta-title">Want a website like these? <em>Let’s build yours next.</em></p>
      <div className="wcta-actions">
        <Link prefetch={false} className="hero-cta wcta-btn" href="/contact">Get my free demo</Link>
        <Link prefetch={false} className="wcta-link" href="/work">See every project</Link>
      </div>
    </div>
  </div>;
}
