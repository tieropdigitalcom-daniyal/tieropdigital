"use client";
import { useState } from "react";
import type { ProductDetails } from "@/lib/products";

type Lang = "ur" | "en";

/** Product description with an Urdu / English switch. Urdu is shown first for farmers. */
export function ProductDescription({ details }: { details: Record<Lang, ProductDetails> }) {
  const [lang, setLang] = useState<Lang>("ur");
  const d = details[lang];
  const ur = lang === "ur";
  return <section className="pd-desc" aria-labelledby="pd-desc-title">
    <div className="pd-lang" role="group" aria-label="Language / زبان">
      {(["ur", "en"] as Lang[]).map(key => <button key={key} type="button" aria-pressed={lang === key} onClick={() => setLang(key)} lang={key}>{details[key].label}</button>)}
    </div>
    <div className={`pd-desc-body${ur ? " is-ur" : ""}`} lang={lang} dir={ur ? "rtl" : "ltr"}>
      <h2 id="pd-desc-title">{d.title}</h2>
      <p className="pd-desc-intro">{d.intro}</p>
      <div className="pd-desc-grid">
        <div><h3>{d.pointsTitle}</h3><ul>{d.points.map(point => <li key={point}>{point}</li>)}</ul></div>
        <div><h3>{d.stepsTitle}</h3><ol>{d.steps.map(step => <li key={step}>{step}</li>)}</ol></div>
      </div>
      <p className="pd-desc-store"><strong>{d.storeTitle}</strong> {d.store}</p>
    </div>
  </section>;
}
