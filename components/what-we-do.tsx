"use client";
import Link from "next/link";
import { useEffect, useRef, type CSSProperties } from "react";
import { Arrow } from "./icons";
import { ServiceIcon } from "./service-icon";

const services = [
  { name: "Websites & Webflow", icon: "web", href: "/services/website-development", accent: "#00e5d0" },
  { name: "Shopify & E-commerce", icon: "shop", href: "/services/shopify-development", accent: "#e3c27a" },
  { name: "Web Apps & Platforms", icon: "code", href: "/services/web-application-development", accent: "#8fb8ff" },
  { name: "AI & Automation", icon: "automation", href: "/services/ai-automation", accent: "#b392ff" },
  { name: "Games & 3D Worlds", icon: "game", href: "/work/umt-life-campus-simulator", accent: "#7cf0a8" },
  { name: "Brand, Video & Growth", icon: "video", href: "/services/video-editing-ai-video", accent: "#ff5c8a" },
];

/** Statement words; `true` marks words that light up in the accent colour. */
const statement: [string, boolean?][] = [["We"], ["help"], ["businesses"], ["in"], ["Pakistan"], ["and"], ["worldwide"], ["turn"], ["ideas"], ["into"], ["websites,", true], ["systems", true], ["and", true], ["stories", true], ["that"], ["bring"], ["real"], ["results."]];

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const ease = (n: number) => 1 - Math.pow(1 - n, 3);

/**
 * What we do on one screen: title, a statement that lights up as you scroll,
 * and six service cards (icon + bold name) that fly in from the left and right.
 */
export function WhatWeDo() {
  const root = useRef<HTMLElement>(null);
  const text = useRef<HTMLParagraphElement>(null);
  const grid = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const el = root.current, t = text.current, g = grid.current;
    if (!el || !t || !g) return;
    const cards = Array.from(g.children) as HTMLElement[];
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--wd-read", "1");
      cards.forEach(card => card.style.setProperty("--fly", "1"));
      return;
    }
    let frame = 0, read = -1;
    const last = cards.map(() => -1);
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const tr = t.getBoundingClientRect();
      const r = clamp01((vh * .9 - tr.top) / (vh * .45 + tr.height * .6));
      if (Math.abs(r - read) > .001) { read = r; el.style.setProperty("--wd-read", r.toFixed(4)); }
      // Cards fly in while the grid travels from the bottom of the screen to 45%, one after another.
      const top = g.getBoundingClientRect().top;
      const p = clamp01((vh * 1.02 - top) / (vh * .55));
      // One row (desktop): outer cards first. Several rows: row by row.
      const cols = getComputedStyle(g).gridTemplateColumns.split(" ").length;
      cards.forEach((card, i) => {
        const order = cols >= cards.length ? Math.min(i, cards.length - 1 - i) : Math.floor(i / cols) * 1.5 + (i % cols) * .4;
        const v = ease(clamp01(p * 1.6 - order * .12));
        if (Math.abs(v - last[i]) > .001) { last[i] = v; card.style.setProperty("--fly", v.toFixed(4)); }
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
    return () => { watch.disconnect(); removeEventListener("scroll", queue); removeEventListener("resize", queue); cancelAnimationFrame(frame); };
  }, []);

  return <section ref={root} className="wd" id="expertise" aria-labelledby="wd-title" style={{ "--wd-words": statement.length } as CSSProperties}>
    <div className="wd-inner shell">
      <span className="eyebrow wd-kicker">01 / WHAT WE DO</span>
      <h2 id="wd-title" className="wd-title">What we <em>do.</em></h2>
      <p ref={text} className="wd-statement" aria-label={statement.map(([w]) => w).join(" ")}>
        {statement.map(([word, accent], i) => <span key={i} aria-hidden="true" className={accent ? "is-accent" : undefined} style={{ "--i": i } as CSSProperties}>{word} </span>)}
      </p>
      <ul ref={grid} className="wd-grid">
        {services.map(item => <li key={item.name} style={{ "--item-accent": item.accent, "--fly": 0 } as CSSProperties}>
          <Link prefetch={false} href={item.href} className="wd-card">
            <span className="wd-icon"><ServiceIcon name={item.icon} /></span>
            <strong>{item.name}</strong>
            <span className="wd-card-arrow" aria-hidden="true"><Arrow /></span>
          </Link>
        </li>)}
      </ul>
      <Link prefetch={false} href="/services" className="text-link wd-all">All services <Arrow /></Link>
    </div>
  </section>;
}
