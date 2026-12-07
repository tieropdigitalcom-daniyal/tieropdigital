"use client";
import { useEffect, useState, useRef, useSyncExternalStore, type FormEvent } from "react";
import { inquirySchema } from "@/lib/inquiry-schema";
import { createRequestId } from "@/lib/request-id";
import { projectEmail, type InquiryEmail } from "@/lib/inquiry-email";
import { EMAIL, WHATSAPP_URL, serviceCatalog } from "@/lib/content";
import { serviceNames } from "@/lib/service-names";
import { Arrow } from "./icons";

type Delivery = { emailReady: boolean; csrf?: string };
type Draft = ReturnType<typeof projectEmail>;

function subscribeToLocation(listener: () => void) {
  window.addEventListener("popstate", listener);
  return () => window.removeEventListener("popstate", listener);
}

function requestedServiceFromLocation() {
  const requestedService = new URLSearchParams(window.location.search).get("service");
  return serviceCatalog.find(item => item.title === requestedService)?.title ?? serviceNames.find(name => name === requestedService) ?? "";
}

// Static HTML and the first hydration render share the same empty snapshot.
function serverSelectedService() { return ""; }

export function ContactForm() {
  const [delivery, setDelivery] = useState<Delivery>({ emailReady: false });
  const [draft, setDraft] = useState<Draft | null>(null);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);
  const selectedService = useSyncExternalStore(subscribeToLocation, requestedServiceFromLocation, serverSelectedService);
  const [notice, setNotice] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const lastPayload = useRef("");
  const requestId = useRef("");
  const result = useRef<HTMLDivElement>(null);
  const request = useRef<AbortController | null>(null);
  const alive = useRef(false);

  useEffect(() => {
    alive.current = true;
    requestId.current = createRequestId();
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 6000);
    fetch("/api/inquiry", { cache: "no-store", signal: controller.signal })
      .then(async response => { if (!response.ok) throw Error(); return response.json() as Promise<Delivery>; })
      .then(data => { if (alive.current) setDelivery(data); })
      .catch(() => { /* The complete email draft is available even without the backend. */ })
      .finally(() => { clearTimeout(timeout); if (alive.current) setLoading(false); });
    return () => { alive.current = false; clearTimeout(timeout); controller.abort(); request.current?.abort(); };
  }, []);

  useEffect(() => {
    if (!draft && !success && !notice) return;
    const element = result.current;
    if (!element) return;
    element.focus({ preventScroll: true });
    element.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" });
  }, [draft, success, notice]);

  function prepareDraft(data: InquiryEmail, open = false) {
    const links = projectEmail(data, EMAIL, selectedService);
    setDraft(links);
    // Keep this synchronous with the visitor's submit gesture. Never auto-send.
    if (open) window.location.assign(links.mailto);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const previewOnly = (event.nativeEvent as SubmitEvent).submitter?.getAttribute("value") === "preview";
    const form = new FormData(event.currentTarget);
    const parsed = inquirySchema.safeParse({ email: form.get("email"), ...(selectedService ? { service: selectedService } : {}), website: form.get("website") ?? "", requestId: requestId.current || createRequestId() });
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) fieldErrors[String(issue.path[0])] ??= issue.message;
      setErrors(fieldErrors);
      document.getElementById(`inquiry-${Object.keys(fieldErrors)[0]}`)?.focus();
      return;
    }
    const fingerprint = JSON.stringify([parsed.data.email, selectedService]);
    if (lastPayload.current && lastPayload.current !== fingerprint) parsed.data.requestId = createRequestId();
    requestId.current = parsed.data.requestId;
    lastPayload.current = fingerprint;
    setErrors({}); setNotice(""); setDraft(null);
    if (previewOnly || !delivery.emailReady) { prepareDraft(parsed.data, !previewOnly); return; }
    setSending(true);
    const controller = new AbortController();
    request.current = controller;
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch("/api/inquiry", {
        method: "POST", headers: { "Content-Type": "application/json", "X-CSRF-Token": delivery.csrf ?? "" },
        body: JSON.stringify(parsed.data),
        signal: controller.signal,
      });
      const data = await response.json() as { accepted?: boolean; error?: string };
      if (!response.ok || data.accepted !== true) throw new Error(data.error ?? "We couldn’t confirm your request. Please try again or use the email below.");
      if (alive.current) setSuccess(true);
    } catch (error) {
      if (!alive.current) return;
      setNotice(error instanceof Error && error.name !== "AbortError" ? error.message : "The connection took too long. Your details are safe below; send them from your email app.");
      prepareDraft(parsed.data);
    } finally { clearTimeout(timeout); if (alive.current) setSending(false); }
  }

  return <div className={`contact-form-panel booking-panel${success ? " has-result" : ""}`}>
    <div className="form-heading"><span className="eyebrow"><span className="status-dot" /> FREE CALL OR MEETING</span><span className="form-heading-mark" aria-hidden="true">↗</span></div>
    <h2>Book a free meeting<span>.</span></h2>
    <p className="form-intro">Just leave your email. We’ll reply with a time for a free call or online meeting.</p>
    {selectedService && <p className="selected-service">About / <strong>{selectedService}</strong></p>}
    {(draft || success || notice) && <div ref={result} className={`inquiry-result${success ? " is-accepted" : ""}`} role="status" aria-live="polite" aria-atomic="true" tabIndex={-1}>
      <span className="inquiry-result-icon" aria-hidden="true">{success ? "✓" : "↗"}</span>
      <h3>{success ? "Booked — check your inbox." : "One last step."}</h3>
      <p>{success ? "We’ll email you shortly with a time for your free call or meeting." : "Your request email is ready. Open it in your email app and press Send."}</p>
      {notice && <p className="inquiry-result-notice">{notice}</p>}
      {draft && <div className="inquiry-result-actions"><a className="button button-primary" href={draft.mailto}>Open email app <Arrow /></a><a className="inquiry-gmail-link" href={draft.gmail} target="_blank" rel="noopener noreferrer">Open in Gmail <Arrow /></a></div>}
      {!success && <span className="inquiry-result-recipient">To {EMAIL}</span>}
    </div>}
    {!success && <form onSubmit={submit} noValidate aria-busy={sending} className="booking-form">
      <fieldset disabled={sending} className="booking-fields">
        <legend className="sr-only">Book a free meeting</legend>
        <label htmlFor="inquiry-email" className="sr-only">Your email</label>
        <input id="inquiry-email" name="email" type="email" inputMode="email" autoComplete="email" maxLength={254} aria-invalid={!!errors.email} aria-describedby={errors.email ? "error-email" : undefined} placeholder="Your email address" required />
        <button className="button button-primary submit-button" type="submit" disabled={sending} aria-busy={sending}>{sending ? "Booking…" : "Book free meeting"}<Arrow /></button>
        <div className="honeypot" aria-hidden="true"><label htmlFor="inquiry-website">Leave this field empty</label><input id="inquiry-website" name="website" tabIndex={-1} autoComplete="off" /></div>
      </fieldset>
      {errors.email && <span id="error-email" className="field-error">{errors.email}</span>}
      <p className="booking-note">{loading || delivery.emailReady ? "No spam. Your email is only used to arrange the meeting." : "Opens a ready-to-send email in your email app."} <a href="/privacy">Privacy</a></p>
      <a className="form-whatsapp" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">Or message us on WhatsApp <Arrow /></a>
    </form>}
  </div>;
}
