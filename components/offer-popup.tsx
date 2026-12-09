"use client";
import { useEffect, useState } from "react";
import { WHATSAPP_URL } from "@/lib/content";
import { Arrow } from "./icons";

const KEY = "tierop-chatgpt-offer-closed";
const message = "Hello Tierop Digital, I want the ChatGPT crazy offer: PKR 400 for 1 month. Please confirm plan details and activation.";

/** A small offer message shown once per visit when the website opens, with a close (×) button. */
export function OfferPopup() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem(KEY) === "1"; } catch { /* storage blocked: still show once */ }
    if (seen) return;
    const timer = window.setTimeout(() => setOpen(true), 1600);
    return () => clearTimeout(timer);
  }, []);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") close(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);
  function close() {
    setOpen(false);
    try { sessionStorage.setItem(KEY, "1"); } catch { /* ignore */ }
  }
  if (!open) return null;
  return <aside className="offer-pop" role="dialog" aria-modal="false" aria-labelledby="offer-pop-title">
    <button type="button" className="offer-pop-close" onClick={close} aria-label="Close offer">×</button>
    <img src="/assets/offers/chatgpt.svg" alt="" width="44" height="44" className="offer-pop-logo" />
    <div className="offer-pop-body">
      <span className="offer-pop-tag">CRAZY OFFER</span>
      <strong id="offer-pop-title">ChatGPT for <span>Rs 400</span> only</strong>
      <span className="offer-pop-was"><s>Rs 5,700</s> · 1 month · single user</span>
    </div>
    <a className="offer-pop-cta" href={`${WHATSAPP_URL}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" onClick={close}>Get it now <Arrow /></a>
  </aside>;
}
