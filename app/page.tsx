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
  return <main id="main"><section className="hero" aria-labelledby="hero-title"><div className="hero-art"><Portrait /></div><div className="hero-scrim" aria-hidden="true" /><div className="hero-orbits" aria-hidden="true"><span /><span /><i /></div><div className="hero-content shell"><h1 id="hero-title"><span className="hero-line">BEYOND</span><span className="hero-line hero-accent">ORDINARY<span className="hero-period">.</span></span></h1><div className="hero-actions"><Link prefetch={false} className="button button-primary" href="/work">Explore our work <Arrow /></Link><Link prefetch={false} className="button button-primary" href="/contact">Free demo <Arrow /></Link></div></div></section><div className="discipline-strip" aria-hidden="true"><div className="shell"><span>THOUGHTFUL STRATEGY</span><Spark /><span>DISTINCTIVE DESIGN</span><Spark /><span>PRECISE DEVELOPMENT</span><Spark /><span>EVERY DETAIL MATTERS</span></div></div><ConnectionScene /><WhatWeDo /><BloomWork /><HomeWorkRail /><HomeInquiry /></main>;
}
