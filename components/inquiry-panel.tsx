"use client";
import { useEffect, useState } from "react";
import { ContactForm } from "./contact-form";
import { IdeaForm } from "./idea-form";

type Mode = "call" | "idea";

/** Two ways to start: book a free call (email only) or share a project idea. */
export function InquiryPanel() {
  const [mode, setMode] = useState<Mode>("call");
  useEffect(() => {
    // Links like /contact#share-idea open the idea form straight away.
    const sync = () => { if (window.location.hash === "#share-idea") setMode("idea"); };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  return <div className="inquiry-panel" id="share-idea">
    <div className="inquiry-switch" role="group" aria-label="How would you like to start?">
      <button type="button" className="inquiry-switch-button" aria-pressed={mode === "call"} onClick={() => setMode("call")}>Book a free call</button>
      <button type="button" className="inquiry-switch-button" aria-pressed={mode === "idea"} onClick={() => setMode("idea")}>Share your idea</button>
    </div>
    {mode === "call" ? <ContactForm /> : <IdeaForm />}
  </div>;
}
