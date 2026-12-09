"use client";
import { useEffect, useRef, useState } from "react";

const words = ["websites", "web apps", "online stores", "games", "AI tools"];

/**
 * Hero line: "We build ___ that people remember." The word changes every couple of
 * seconds, and tapping it jumps to the next one straight away.
 */
export function HeroRotator() {
  const [index, setIndex] = useState(0);
  const timer = useRef<number>(0);
  const start = () => {
    window.clearInterval(timer.current);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timer.current = window.setInterval(() => setIndex(current => (current + 1) % words.length), 2200);
  };
  useEffect(() => { start(); return () => window.clearInterval(timer.current); }, []);
  const next = () => { setIndex(current => (current + 1) % words.length); start(); };
  return <p className="hero-rotator">
    <span className="sr-only">We build websites, web apps, online stores, games and AI tools that people remember.</span>
    <span aria-hidden="true">We build <button type="button" tabIndex={-1} className="hero-rotator-slot" onClick={next}><span key={index} className="hero-rotator-word">{words[index]}</span></button> that people remember.</span>
  </p>;
}
