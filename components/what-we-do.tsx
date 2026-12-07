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

/** Statement words; `true` marks words that light up in the accent colour. */
const statement: [string, boolean?][] = [["We"], ["help"], ["businesses"], ["in"], ["Pakistan"], ["and"], ["worldwide"], ["turn"], ["ideas"], ["into"], ["websites,", true], ["systems", true], ["and", true], ["stories", true], ["that"], ["bring"], ["real"], ["results."]];

const slug = (title: string) => "wd-" + title.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * What we do, in the style of savvyprogrammers.com: a big centred title, a statement that
 * lights up word by word as you scroll, a sticky list of the six disciplines, then one block
 * per discipline whose photo opens up as it scrolls into view.
 */
export function WhatWeDo() {
  const root = useRef<HTMLElement>(null);
  const text = useRef<HTMLParagraphElement>(null);
  const tabs = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = root.current, t = text.current;
    if (!el || !t) return;
    const blocks = Array.from(el.querySelectorAll<HTMLElement>(".wd-block"));
    const frames = Array.from(el.querySelectorAll<HTMLElement>(".wd-frame"));
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Which discipline is in the middle of the screen.
    const spy = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
    }, { rootMargin: "-45% 0px -50% 0px" });
    blocks.forEach(block => spy.observe(block));

    if (reduced) {
      el.style.setProperty("--wd-read", "1");
      frames.forEach(frame => frame.style.setProperty("--open", "1"));
      return () => spy.disconnect();
    }

    el.dataset.anim = "on";
    const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("is-in"); reveal.unobserve(entry.target); }
    }), { threshold: .18 });
    blocks.forEach(block => reveal.observe(block));

    let frame = 0, read = -1;
    const opened = frames.map(() => -1);
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const tr = t.getBoundingClientRect();
      // Words light up while the statement travels from 88% to 40% of the screen.
      const r = clamp01((vh * .88 - tr.top) / (vh * .48 + tr.height * .6));
      if (Math.abs(r - read) > .001) { read = r; el.style.setProperty("--wd-read", r.toFixed(4)); }
      frames.forEach((f, i) => {
        const top = f.getBoundingClientRect().top;
        if (top > vh * 1.2 || top < -vh) return;
        // Each photo opens while its top travels from the bottom of the screen to 30%.
        const o = clamp01((vh - top) / (vh * .7));
        if (Math.abs(o - opened[i]) > .001) { opened[i] = o; f.style.setProperty("--open", o.toFixed(4)); }
      });
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(update); };
    let listening = false;
    const watch = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !listening) { listening = true; addEventListener("scroll", queue, { passive: true }); addEventListener("resize", queue); queue(); }
      else if (!entry.isIntersecting && listening) { listening = false; removeEventListener("scroll", queue); removeEventListener("resize", queue); }
    }, { rootMargin: "25% 0px" });
    watch.observe(el);
    update();
    return () => { spy.disconnect(); reveal.disconnect(); watch.disconnect(); removeEventListener("scroll", queue); removeEventListener("resize", queue); cancelAnimationFrame(frame); };
  }, []);

  // Keep the active tab visible in the horizontally scrolling list on phones.
  useEffect(() => {
    const list = tabs.current, tab = list?.children[active] as HTMLElement | undefined;
    if (!list || !tab || list.scrollWidth <= list.clientWidth) return;
    list.scrollTo({ left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2, behavior: "smooth" });
  }, [active]);

  return <section ref={root} className="wd" id="expertise" aria-labelledby="wd-title" style={{ "--wd-words": statement.length, "--wd-accent": disciplines[active].accent } as CSSProperties}>
    <header className="wd-head shell">
      <span className="eyebrow wd-kicker">01 / WHAT WE DO</span>
      <h2 id="wd-title" className="wd-title">What we <em>do.</em></h2>
      <p ref={text} className="wd-statement" aria-label={statement.map(([w]) => w).join(" ")}>
        {statement.map(([word, accent], i) => <span key={i} aria-hidden="true" className={accent ? "is-accent" : undefined} style={{ "--i": i } as CSSProperties}>{word} </span>)}
      </p>
    </header>

    <nav className="wd-tabs" aria-label="Our disciplines">
      <div ref={tabs} className="wd-tabs-list shell">
        {disciplines.map((item, i) => <a key={item.title} href={`#${slug(item.title)}`} aria-current={active === i ? "true" : undefined} style={{ "--item-accent": item.accent } as CSSProperties}>
          <span className="mono">{pad(i + 1)}</span>{item.title}
        </a>)}
      </div>
    </nav>

    <div className="wd-blocks shell">
      {disciplines.map((item, i) => <article key={item.title} id={slug(item.title)} data-index={i} className="wd-block" style={{ "--item-accent": item.accent } as CSSProperties}>
        <div className="wd-copy">
          <span className="mono wd-num">{pad(i + 1)} — {item.title.toUpperCase()}</span>
          <h3>{item.line}</h3>
          <p>{item.description}</p>
          <ul className="wd-tags">{item.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
          <Link prefetch={false} href={item.href} className="wd-link">Learn more about {item.short.toLowerCase()} <Arrow /></Link>
        </div>
        <div className="wd-media">
          <div className="wd-frame">
            <PortfolioImage image={item.image} width={1400} sizes="(max-width: 760px) 100vw, 50vw" label={item.title} accent={item.accent} />
            <span className="wd-frame-shade" aria-hidden="true" />
            <span className="wd-frame-index mono" aria-hidden="true"><strong>{pad(i + 1)}</strong> / {pad(disciplines.length)}</span>
            <span className="wd-frame-label mono" aria-hidden="true">{item.short.toUpperCase()}</span>
          </div>
        </div>
      </article>)}
    </div>

    <div className="wd-footer shell"><span className="mono">STRATEGY · DESIGN · ENGINEERING · AI · PLAY</span><Link prefetch={false} href="/services" className="text-link">All services <Arrow /></Link><Link prefetch={false} href="/work" className="text-link">See our work <Arrow /></Link></div>
  </section>;
}
