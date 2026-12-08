"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { Arrow, WhatsApp } from "./icons";
import { EMAIL, WHATSAPP_URL } from "@/lib/content";

const loadInquiry = () => import("./inquiry-panel").then(module => module.InquiryPanel);
const Inquiry = dynamic(loadInquiry, {
  ssr: false,
  loading: () => <p className="home-inquiry-loading" role="status">Loading…</p>,
});

export function HomeInquiry() {
  const root = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    // Prepare the form just before it is needed, keeping its code off the initial load.
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { setReady(true); observer.disconnect(); }
    }, { rootMargin: "900px" });
    if (root.current) observer.observe(root.current);
    return () => { observer.disconnect(); };
  }, []);

  return <section ref={root} className="home-inquiry section" id="start-a-project" aria-labelledby="home-inquiry-title">
    <div className="shell">
      <div className="section-label"><span className="eyebrow">FREE CALL OR MEETING</span></div>
      <div className="home-inquiry-layout">
        <div className="home-inquiry-copy">
          <h2 id="home-inquiry-title">Your next<br />move<span>.</span></h2>
          <p>Book a free call, or share your idea. Free call first, then a written plan and quote before any work starts. We reply within 24 hours.</p>
          <a className="text-link" href={`mailto:${EMAIL}`}>{EMAIL}<Arrow /></a>
          <a className="home-inquiry-whatsapp wa-icon" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp (opens in a new tab)" title="WhatsApp"><WhatsApp /></a>
        </div>
        <div className="home-inquiry-form">{ready ? <Inquiry /> : <div className="home-inquiry-placeholder"><p>Book a free call or share your idea.</p><a className="button button-outline" href="/contact">Start now <Arrow /></a></div>}</div>
      </div>
    </div>
  </section>;
}
