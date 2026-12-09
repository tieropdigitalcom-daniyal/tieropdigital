"use client";
import { useEffect, useRef, type ReactNode } from "react";

/**
 * Stacking project cards. The stacking itself is CSS (position: sticky), so the
 * scroll stays native and smooth on every device. This only adds depth, tied
 * 1:1 to the scroll position (no easing lag): the card underneath shrinks back
 * and dims as the next one slides over it, and each new card's photo settles
 * from a slight zoom while its text rises in. A "View" cursor follows the mouse.
 */
export function WorkStack({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const stack = root.current, bubble = cursor.current;
    if (!stack || !bubble) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;
    stack.classList.add("ws--live");
    const cards = Array.from(stack.querySelectorAll<HTMLElement>(".ws-card"));
    let frame = 0, visible = false;

    const paint = () => {
      frame = 0;
      const vh = window.innerHeight;
      const boxes = cards.map(card => card.getBoundingClientRect());
      cards.forEach((card, index) => {
        const box = boxes[index];
        const stuck = parseFloat(getComputedStyle(card).top) || 0;
        const enter = Math.min(1, Math.max(0, (vh - box.top) / Math.max(1, vh - stuck)));
        const next = boxes[index + 1];
        const cover = next ? Math.min(1, Math.max(0, (box.bottom - next.top) / box.height)) : 0;
        card.style.setProperty("--e", enter.toFixed(3));
        card.style.setProperty("--c", cover.toFixed(3));
      });
    };
    const request = () => { if (visible && !frame) frame = requestAnimationFrame(paint); };
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; request(); }, { rootMargin: "100px 0px" });
    io.observe(stack);
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    visible = true; paint();

    // "View" cursor for a real mouse.
    const fine = matchMedia("(hover: hover) and (pointer: fine)");
    let x = 0, y = 0, cx = 0, cy = 0, follow = 0;
    const glide = () => {
      cx += (x - cx) * 0.22; cy += (y - cy) * 0.22;
      bubble.style.transform = `translate3d(${cx.toFixed(1)}px,${cy.toFixed(1)}px,0)`;
      follow = Math.abs(x - cx) + Math.abs(y - cy) > 0.5 ? requestAnimationFrame(glide) : 0;
    };
    const move = (event: PointerEvent) => {
      if (!fine.matches || event.pointerType !== "mouse") return;
      const on = !!(event.target as Element | null)?.closest?.(".ws-link");
      if (on && !stack.classList.contains("ws--cursor")) { cx = x = event.clientX; cy = y = event.clientY; }
      stack.classList.toggle("ws--cursor", on);
      x = event.clientX; y = event.clientY;
      if (!follow) follow = requestAnimationFrame(glide);
    };
    const hide = () => stack.classList.remove("ws--cursor");
    stack.addEventListener("pointermove", move, { passive: true });
    stack.addEventListener("pointerleave", hide);

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      stack.removeEventListener("pointermove", move);
      stack.removeEventListener("pointerleave", hide);
      if (frame) cancelAnimationFrame(frame);
      if (follow) cancelAnimationFrame(follow);
      stack.classList.remove("ws--live", "ws--cursor");
      for (const card of cards) { card.style.removeProperty("--e"); card.style.removeProperty("--c"); }
    };
  }, []);

  return <div ref={root} className="ws-stack shell">
    {children}
    <span ref={cursor} className="ws-cursor" aria-hidden="true">Live ↗</span>
  </div>;
}
