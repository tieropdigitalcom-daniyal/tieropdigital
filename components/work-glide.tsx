"use client";
import { useEffect, useRef, type ReactNode } from "react";

/**
 * Pins the home portfolio while the page scrolls and glides the projects sideways,
 * eased every frame so the motion stays smooth on mouse wheels, trackpads and phones.
 * Without JS, with reduced motion or data saver it stays a plain swipeable row.
 */
export function WorkGlide({ head, children }: { head: ReactNode; children: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = root.current, row = track.current, progress = bar.current;
    if (!section || !row || !progress) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduced.matches || saveData) return;
    section.classList.add("wg--pinned");

    const panels = Array.from(row.children) as HTMLElement[];
    let distance = 0, current = 0, target = 0, frame = 0, visible = false;

    const measure = () => {
      distance = Math.max(0, row.scrollWidth - (row.parentElement?.clientWidth ?? window.innerWidth));
      section.style.height = `${window.innerHeight + distance}px`;
      update();
    };
    const update = () => {
      const top = section.getBoundingClientRect().top;
      const p = distance ? Math.min(1, Math.max(0, -top / distance)) : 0;
      target = p * distance;
      if (!frame && visible) frame = requestAnimationFrame(tick);
    };
    const tick = () => {
      frame = 0;
      current += (target - current) * 0.09;
      if (Math.abs(target - current) < 0.3) current = target;
      row.style.transform = `translate3d(${-current.toFixed(1)}px,0,0)`;
      progress.style.transform = `scaleX(${distance ? current / distance : 0})`;
      const middle = window.innerWidth / 2;
      for (const panel of panels) {
        const box = panel.getBoundingClientRect();
        const offset = (box.left + box.width / 2 - middle) / window.innerWidth;
        panel.style.setProperty("--wg-o", Math.max(-1.2, Math.min(1.2, offset)).toFixed(3));
      }
      if (current !== target) frame = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) update(); }, { rootMargin: "200px 0px" });
    io.observe(section);
    const resize = new ResizeObserver(measure);
    resize.observe(row);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", measure);
    measure();
    current = target;
    tick();

    return () => {
      io.disconnect(); resize.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", measure);
      if (frame) cancelAnimationFrame(frame);
      section.classList.remove("wg--pinned");
      section.style.height = "";
      row.style.transform = "";
      for (const panel of panels) panel.style.removeProperty("--wg-o");
    };
  }, []);

  return <section ref={root} className="wg" id="selected-work" aria-labelledby="wg-title">
    <div className="wg-sticky">
      {head}
      <div className="wg-viewport"><div ref={track} className="wg-track">{children}</div></div>
      <div className="wg-progress shell" aria-hidden="true"><span ref={bar} /></div>
    </div>
  </section>;
}
