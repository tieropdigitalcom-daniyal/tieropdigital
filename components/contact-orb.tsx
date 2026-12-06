"use client";
import { useEffect, useRef, useState } from "react";
import { EMAIL, WHATSAPP_URL } from "@/lib/content";
import { WhatsApp } from "./icons";

const WA_TEXT = "Hello Tierop Digital, I have a question.";

/** Floating contact orb: a rotating text ring that opens WhatsApp and email satellites. Shown on every page. */
export function ContactOrb() {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    const onClick = (event: MouseEvent) => { if (root.current && !root.current.contains(event.target as Node)) setOpen(false); };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("mousedown", onClick); };
  }, [open]);

  return <div ref={root} className={`contact-orb${open ? " is-open" : ""}`}>
    <div className="orb-satellites" id="orb-satellites" aria-hidden={!open}>
      <a className="orb-sat orb-sat--wa" href={`${WHATSAPP_URL}?text=${encodeURIComponent(WA_TEXT)}`} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1}>
        <span className="orb-sat-label">WhatsApp<small>Reply in minutes</small></span>
        <span className="orb-sat-icon"><WhatsApp /></span>
      </a>
      <a className="orb-sat orb-sat--mail" href={`mailto:${EMAIL}`} tabIndex={open ? 0 : -1}>
        <span className="orb-sat-label">Email<small>{EMAIL}</small></span>
        <span className="orb-sat-icon"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m4 7 8 6 8-6" /></svg></span>
      </a>
    </div>
    <button type="button" className="orb-core" aria-expanded={open} aria-controls="orb-satellites" aria-label={open ? "Close contact options" : "Contact us on WhatsApp or email"} onClick={() => setOpen(value => !value)}>
      <svg className="orb-ring" viewBox="0 0 120 120" aria-hidden="true">
        <defs><path id="orb-circle" d="M60 60m-47 0a47 47 0 1 1 94 0a47 47 0 1 1-94 0" /></defs>
        <text><textPath href="#orb-circle">LET’S TALK ✦ WHATSAPP ✦ EMAIL ✦ TIEROP ✦</textPath></text>
      </svg>
      <span className="orb-heart" aria-hidden="true">
        <svg className="orb-chat" viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M4 5h16v11H9l-5 4Z" /><path d="M8.5 10.5h.01M12 10.5h.01M15.5 10.5h.01" strokeWidth="2.4" /></svg>
        <svg className="orb-x" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg>
      </span>
      <span className="orb-live" aria-hidden="true" />
    </button>
  </div>;
}
