import Link from "next/link";
import type { Metadata } from "next";
import { Arrow, Spark } from "@/components/icons";
import { ConnectionScene } from "@/components/connection-scene";
import { Portrait } from "@/components/portrait";
import { BloomWork } from "@/components/bloom-work";
import { HomeInquiry } from "@/components/home-inquiry";
import { WhatWeDo } from "@/components/what-we-do";
import { HomeWorkRail } from "@/components/home-work-rail";
export const metadata: Metadata = { alternates: { canonical: "/" } };
export default function Home() {
  return <main id="main"><section className="hero" aria-labelledby="hero-title"><div className="hero-art"><Portrait /></div><div className="hero-scrim" aria-hidden="true" /><div className="hero-orbits" aria-hidden="true"><span /><span /><i /></div><div className="hero-content shell"><div className="hero-kicker eyebrow"><span className="status-dot" /> CREATIVE DIGITAL AGENCY</div><h1 id="hero-title"><span className="hero-line">BEYOND</span><span className="hero-line hero-accent">ORDINARY<span className="hero-period">.</span></span></h1><div className="hero-description"><span className="hero-signal" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" stroke="currentColor" strokeWidth="1.5" /><path d="m4 7.5 8 4.5 8-4.5M12 12v9" stroke="currentColor" strokeWidth="1.5" /></svg></span><p>Distinctive websites. Smarter systems.<br />Creative work built for your business.</p></div><div className="hero-actions"><Link prefetch={false} className="button button-primary" href="/work">Explore our work <Arrow /></Link><Link prefetch={false} className="button button-text" href="/contact">Start a project <Arrow /></Link></div></div><div className="hero-bottom shell"><a className="scroll-cue eyebrow" href="#connection"><span>↓</span> SCROLL TO EXPLORE</a><span className="hero-coordinate mono">DESIGN × TECHNOLOGY × HUMAN EXPERIENCE</span><span className="hero-index mono">01 / 04</span></div><div className="hero-side-label mono" aria-hidden="true">A DIFFERENT KIND OF DIGITAL.</div></section><div className="discipline-strip" aria-hidden="true"><div className="shell"><span>THOUGHTFUL STRATEGY</span><Spark /><span>DISTINCTIVE DESIGN</span><Spark /><span>PRECISE DEVELOPMENT</span><Spark /><span>EVERY DETAIL MATTERS</span></div></div><ConnectionScene /><WhatWeDo /><BloomWork /><HomeWorkRail /><HomeInquiry /></main>;
}
