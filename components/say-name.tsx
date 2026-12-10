"use client";
import { useEffect, useState } from "react";

const SPOKEN = "Tier op, Digital";

function pickVoice(): SpeechSynthesisVoice | undefined {
  const voices = window.speechSynthesis.getVoices();
  return voices.find(v => /en[-_](US|GB)/i.test(v.lang) && /google|samantha|daniel|natural/i.test(v.name))
    ?? voices.find(v => /^en/i.test(v.lang));
}

function Speaker({ playing }: { playing: boolean }) {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" />
    <path className={playing ? "say-wave on" : "say-wave"} d="M15.5 9a4.2 4.2 0 0 1 0 6" />
    <path className={playing ? "say-wave on late" : "say-wave"} d="M18.2 6.5a7.8 7.8 0 0 1 0 11" />
  </svg>;
}

/** Plays "Tier op Digital" out loud so visitors learn how to say the name. */
export function SayName({ variant = "icon" }: { variant?: "icon" | "pill" }) {
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (typeof window.speechSynthesis === "undefined") return;
    window.speechSynthesis.getVoices();
    const warm = () => window.speechSynthesis.getVoices();
    window.speechSynthesis.addEventListener?.("voiceschanged", warm);
    return () => window.speechSynthesis.removeEventListener?.("voiceschanged", warm);
  }, []);

  const say = () => {
    if (typeof window.speechSynthesis === "undefined") return;
    const synth = window.speechSynthesis;
    synth.cancel();
    const line = new SpeechSynthesisUtterance(SPOKEN);
    const voice = pickVoice();
    if (voice) line.voice = voice;
    line.lang = voice?.lang ?? "en-US";
    line.rate = 0.82;
    line.pitch = 1;
    line.onstart = () => setPlaying(true);
    line.onend = line.onerror = () => setPlaying(false);
    synth.speak(line);
  };

  const label = "Hear how to say Tierop Digital: Tier op Digital";

  if (variant === "pill") {
    return <button type="button" className={`say-name say-name-pill${playing ? " is-playing" : ""}`} onClick={say} aria-label={label} title="Tap to hear it">
      <Speaker playing={playing} />
      <span className="say-name-text">Say it <b>TIER · OP</b> Digital</span>
    </button>;
  }

  return <button type="button" className={`say-name say-name-icon${playing ? " is-playing" : ""}`} onClick={say} aria-label={label} title="Tier op Digital (tap to hear)">
    <Speaker playing={playing} />
    <span className="say-name-tip" aria-hidden="true">Tier · op</span>
  </button>;
}
