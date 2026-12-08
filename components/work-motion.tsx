"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

const CARDS = ".pf-card, .home-rail-card";
const MEDIA = ".pf-card-media, .home-rail-media";

/**
 * Premium motion for project cards (Our work page and the home rail):
 * a curtain reveal as each card scrolls in, staggered across the row,
 * and a gentle 3D tilt with a light sheen under a mouse pointer.
 * CSS does the animating; this only sets attributes and two CSS variables.
 * Skipped entirely for reduced motion and data saver.
 */
export function WorkMotion() {
  const pathname = usePathname();
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduced.matches || saveData) return;
    const root = document.documentElement;
    root.classList.add("wm-on");

    const timers = new Set<number>();
    const observed = new WeakSet<Element>();
    const observer = new IntersectionObserver(entries => {
      const entering = entries.filter(entry => entry.isIntersecting).map(entry => entry.target as HTMLElement)
        .sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top || a.getBoundingClientRect().left - b.getBoundingClientRect().left);
      entering.forEach((card, order) => {
        observer.unobserve(card);
        card.style.setProperty("--wm-d", `${Math.min(order, 5) * 120}ms`);
        card.dataset.in = "";
        const timer = window.setTimeout(() => { card.dataset.done = ""; timers.delete(timer); }, 2200 + Math.min(order, 5) * 120);
        timers.add(timer);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });

    const scan = (node: Element) => {
      const cards = node.matches(CARDS) ? [node] : Array.from(node.querySelectorAll(CARDS));
      for (const card of cards) {
        if (observed.has(card)) continue;
        observed.add(card);
        observer.observe(card);
      }
    };
    scan(document.body);
    const mutation = new MutationObserver(records => {
      for (const record of records) for (const node of record.addedNodes) if (node instanceof Element) scan(node);
    });
    mutation.observe(document.body, { childList: true, subtree: true });

    // Tilt + sheen, only for a real mouse.
    const fine = matchMedia("(hover: hover) and (pointer: fine)");
    let frame = 0;
    let active: HTMLElement | null = null;
    let point = { x: 0, y: 0 };
    const paint = () => {
      frame = 0;
      if (!active) return;
      const box = active.getBoundingClientRect();
      const x = (point.x - box.left) / box.width;
      const y = (point.y - box.top) / box.height;
      active.style.setProperty("--wm-rx", `${((0.5 - y) * 7).toFixed(2)}deg`);
      active.style.setProperty("--wm-ry", `${((x - 0.5) * 9).toFixed(2)}deg`);
      active.style.setProperty("--wm-mx", `${(x * 100).toFixed(1)}%`);
      active.style.setProperty("--wm-my", `${(y * 100).toFixed(1)}%`);
      active.style.setProperty("--wm-px", `${((0.5 - x) * 16).toFixed(1)}px`);
      active.style.setProperty("--wm-py", `${((0.5 - y) * 12).toFixed(1)}px`);
    };
    const reset = (media: HTMLElement) => {
      media.classList.remove("wm-tilting");
      for (const name of ["--wm-rx", "--wm-ry", "--wm-px", "--wm-py"]) media.style.removeProperty(name);
    };
    const move = (event: PointerEvent) => {
      if (!fine.matches || event.pointerType !== "mouse") return;
      const media = (event.target as Element | null)?.closest?.(MEDIA) as HTMLElement | null;
      if (media !== active) {
        if (active) reset(active);
        active = media;
        if (active) active.classList.add("wm-tilting");
      }
      if (!active) return;
      point = { x: event.clientX, y: event.clientY };
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const leave = () => { if (active) reset(active); active = null; };
    document.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("mouseleave", leave);
    window.addEventListener("blur", leave);

    return () => {
      observer.disconnect(); mutation.disconnect();
      for (const timer of timers) clearTimeout(timer);
      if (frame) cancelAnimationFrame(frame);
      leave();
      document.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("mouseleave", leave);
      window.removeEventListener("blur", leave);
      root.classList.remove("wm-on");
      document.querySelectorAll<HTMLElement>(CARDS).forEach(card => { delete card.dataset.in; delete card.dataset.done; });
    };
  }, [pathname]);
  return null;
}
