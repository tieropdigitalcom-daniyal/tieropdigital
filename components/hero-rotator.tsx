"use client";
import { useEffect, useState } from "react";

const words = ["websites", "web apps", "online stores", "games", "AI tools"];

/** Hero line: "We build ___ that people remember." The word changes every couple of seconds. */
export function HeroRotator() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setIndex(current => (current + 1) % words.length), 2200);
    return () => clearInterval(timer);
  }, []);
  return <p className="hero-rotator">
    <span className="sr-only">We build websites, web apps, online stores, games and AI tools that people remember.</span>
    <span aria-hidden="true">We build <span className="hero-rotator-slot"><span key={index} className="hero-rotator-word">{words[index]}</span></span> that people remember.</span>
  </p>;
}
