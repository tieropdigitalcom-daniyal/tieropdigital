"use client";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { PortfolioImage } from "./portfolio-image";
import { Arrow } from "./icons";

const disciplines = [
  { title: "Websites & Webflow", short: "Brand websites", line: "Brand websites that look expensive and load fast.", description: "Editorial design, clean code and a CMS your team can actually use — built to turn visitors into inquiries.", tags: ["Web design", "Webflow", "Landing pages"], href: "/services/website-development", accent: "#00e5d0", image: { src: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4", alt: "A designer presenting a website layout on a laptop" } },
  { title: "Shopify & e-commerce", short: "Online stores", line: "Storefronts with the polish of a flagship boutique.", description: "Custom Shopify themes, shoppable lookbooks and a checkout journey designed around how your customers buy.", tags: ["Shopify", "Liquid", "Conversion"], href: "/services/shopify-development", accent: "#e3c27a", image: { src: "https://images.unsplash.com/photo-1609658041630-b36ca9263f74", alt: "A fashion model in a yellow top and denim" } },
  { title: "Web apps & platforms", short: "Custom software", line: "Portals, dashboards and SaaS — engineered to scale.", description: "Full-stack products with real data, secure logins and payments, shaped around the way your business runs.", tags: ["MERN", "Next.js", "Supabase"], href: "/services/web-application-development", accent: "#8fb8ff", image: { src: "https://images.unsplash.com/photo-1553877522-43269d4ea984", alt: "A developer working on a laptop" } },
  { title: "AI & automation", short: "Smarter systems", line: "Chatbots and workflows that quietly do the busywork.", description: "Assistants grounded in your own knowledge, connected tools and automations that give your team hours back.", tags: ["AI chatbots", "LLM & RAG", "Workflows"], href: "/services/ai-automation", accent: "#b392ff", image: { src: "https://images.unsplash.com/photo-1573164574572-cb89e39749b4", alt: "A team working together around laptops" } },
  { title: "Games & 3D worlds", short: "Playable worlds", line: "Playable worlds, from campus simulators to brand games.", description: "Godot and Unity experiences for PC and the browser — like UMT Life, our campus simulator live on HTC VIVERSE.", tags: ["Godot", "Unity", "VIVERSE"], href: "/work/umt-life-campus-simulator", accent: "#7cf0a8", image: { src: "https://images.unsplash.com/photo-1542751371-adc38448a05e", alt: "A player exploring a 3D game world" } },
  { title: "Brand, video & growth", short: "Creative & growth", line: "Identities, films and reels people stop scrolling for.", description: "Brand systems, cinematic edits, AI video and SEO that make sure the right people find you.", tags: ["Branding", "AI video", "SEO"], href: "/services/video-editing-ai-video", accent: "#ff5c8a", image: { src: "https://images.unsplash.com/photo-1485846234645-a62644f84728", alt: "A clapperboard on a film set" } },
] as const;

const DURATION = 5200;

/** Statement words; `true` marks words that light up in the accent colour. */
const statement: [string, boolean?][] = [["We"], ["help"], ["businesses"], ["in"], ["Pakistan"], ["and"], ["worldwide"], ["turn"], ["ideas"], ["into"], ["websites,", true], ["systems", true], ["and", true], ["stories", true], ["that"], ["bring"], ["real"], ["results."]];
const studioImage = { src: "https://images.unsplash.com/photo-1573164574572-cb89e39749b4", alt: "The Tierop Digital team working together around laptops" };

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

/** Savvy-style opener: big title, a statement that lights up word by word as you scroll, and a photo card that opens up. */
function WhatWeDoIntro() {
  const root = useRef<HTMLElement>(null);
  const text = useRef<HTMLParagraphElement>(null);
  const media = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current, t = text.current, m = media.current;
    if (!el || !t || !m) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--wwd-read", "1"); el.style.setProperty("--wwd-open", "1"); return;
    }
    let frame = 0, read = -1, open = -1;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const tr = t.getBoundingClientRect(), mr = m.getBoundingClientRect();
      // Words light up while the statement travels from 88% to 40% of the screen.
      const r = clamp01((vh * .88 - tr.top) / (vh * .48 + tr.height * .6));
      // The photo opens while its top travels from the bottom of the screen to 25%.
      const o = clamp01((vh - mr.top) / (vh * .75));
      if (Math.abs(r - read) > .001) { read = r; el.style.setProperty("--wwd-read", r.toFixed(4)); }
      if (Math.abs(o - open) > .001) { open = o; el.style.setProperty("--wwd-open", o.toFixed(4)); }
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(update); };
    let active = false;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !active) { active = true; addEventListener("scroll", queue, { passive: true }); addEventListener("resize", queue); queue(); }
      else if (!entry.isIntersecting && active) { active = false; removeEventListener("scroll", queue); removeEventListener("resize", queue); update(); }
    }, { rootMargin: "20% 0px" });
    io.observe(el);
    update();
    return () => { io.disconnect(); removeEventListener("scroll", queue); removeEventListener("resize", queue); cancelAnimationFrame(frame); };
  }, []);

  return <section ref={root} className="wwd-intro" aria-labelledby="wwd-intro-title" style={{ "--wwd-words": statement.length } as CSSProperties}>
    <div className="shell wwd-intro-inner">
      <span className="eyebrow wwd-intro-kicker">01 / WHAT WE DO</span>
      <h2 id="wwd-intro-title" className="wwd-intro-title">What we <em>do.</em></h2>
      <p ref={text} className="wwd-intro-statement" aria-label={statement.map(([w]) => w).join(" ")}>
        {statement.map(([word, accent], i) => <span key={i} aria-hidden="true" className={accent ? "is-accent" : undefined} style={{ "--i": i } as CSSProperties}>{word} </span>)}
      </p>
      <div ref={media} className="wwd-intro-media">
        <div className="wwd-intro-frame">
          <PortfolioImage image={studioImage} width={1800} sizes="(max-width: 760px) 100vw, 1200px" label="Tierop Digital" />
          <span className="wwd-intro-shade" aria-hidden="true" />
          <div className="wwd-intro-caption">
            <span className="mono">TIEROP DIGITAL · STUDIO</span>
            <strong>Strategy, design, engineering &amp; AI — <em>under one roof.</em></strong>
          </div>
        </div>
      </div>
    </div>
  </section>;
}

export function WhatWeDo() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(false);
  const [visible, setVisible] = useState(false);
  const current = disciplines[active];

  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    setAuto(!reduced);
    const observer = new IntersectionObserver(entries => setVisible(entries[0].isIntersecting), { threshold: .35 });
    if (root.current) observer.observe(root.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!auto || !visible) return;
    const timer = setTimeout(() => setActive(value => (value + 1) % disciplines.length), DURATION);
    return () => clearTimeout(timer);
  }, [auto, visible, active]);

  const choose = (index: number) => { setAuto(false); setActive(index); };

  return <>
  <WhatWeDoIntro />
  <section ref={root} className="wwd" id="expertise" aria-labelledby="wwd-title" data-running={auto && visible} style={{ "--wwd-accent": current.accent, "--wwd-duration": `${DURATION}ms` } as CSSProperties}>
    <div className="wwd-inner shell">
      <div className="wwd-copy">
        <div className="wwd-label"><span className="eyebrow">OUR DISCIPLINES</span><span className="mono">SIX DISCIPLINES. ONE STUDIO.</span></div>
        <h2 id="wwd-title" className="wwd-title">How we <em>help.</em></h2>
        <p className="wwd-statement">Design, engineering and AI under one roof — so your brand, your store and your systems finally speak the same language.</p>
        <ol className="wwd-list">{disciplines.map((item, index) => <li key={item.title}>
          <button type="button" aria-pressed={active === index} onClick={() => choose(index)} onMouseEnter={() => { if (matchMedia("(hover: hover)").matches) choose(index); }} onFocus={() => choose(index)} style={{ "--item-accent": item.accent } as CSSProperties}>
            <span className="mono wwd-num">{String(index + 1).padStart(2, "0")}</span>
            <span className="wwd-name">{item.title}</span>
            <span className="wwd-short mono">{item.short.toUpperCase()}</span>
            <span className="wwd-progress" aria-hidden="true"><i key={`${active}-${auto}`} /></span>
          </button>
        </li>)}</ol>
      </div>

      <div className="wwd-stage" aria-live="polite">
        {disciplines.map((item, index) => <div key={item.title} className="wwd-photo" data-active={active === index} aria-hidden={active !== index}><PortfolioImage image={item.image} width={1400} sizes="(max-width: 760px) 100vw, 56vw" label={item.title} accent={item.accent} /></div>)}
        <span className="wwd-stage-shade" aria-hidden="true" />
        <span className="wwd-stage-index mono" aria-hidden="true"><strong>{String(active + 1).padStart(2, "0")}</strong> / {String(disciplines.length).padStart(2, "0")}</span>
        <div className="wwd-panel" key={current.title}>
          <span className="mono wwd-panel-kicker">{current.short.toUpperCase()}</span>
          <h3>{current.line}</h3>
          <p>{current.description}</p>
          <div className="wwd-panel-bottom">
            <ul>{current.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
            <Link prefetch={false} href={current.href} className="wwd-panel-link">Explore <Arrow /></Link>
          </div>
        </div>
      </div>
    </div>
    <div className="wwd-footer shell"><span className="mono">STRATEGY · DESIGN · ENGINEERING · AI · PLAY</span><Link prefetch={false} href="/services" className="text-link">All services <Arrow /></Link><Link prefetch={false} href="/work" className="text-link">See our work <Arrow /></Link></div>
  </section>
  </>;
}
