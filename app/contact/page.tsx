import { DepthArt } from "@/components/depth-art";
import Link from "next/link";
import type { Metadata } from "next";
import { Arrow, WhatsApp } from "@/components/icons";
import { ContactForm } from "@/components/contact-form";
import { EMAIL, INSTAGRAM_URL, WHATSAPP_URL, WHATSAPP_NUMBER } from "@/lib/content";
export const metadata: Metadata = { title: "Book a Free Meeting", description: "Book a free call or meeting with TIEROP DIGITAL. Just leave your email.", alternates: { canonical: "/contact" } };
export default function ContactPage() {
  return <main id="main"><div className="page-intro contact-intro shell"><DepthArt priority /><span className="eyebrow">FREE CALL OR MEETING</span><h1>Let’s talk<span className="cyan">.</span></h1></div><div className="contact-layout shell depth-section"><DepthArt variant="bloom" className="depth-art-contact" /><aside className="contact-aside"><span className="eyebrow">OR REACH US DIRECTLY</span><a className="contact-email" href={`mailto:${EMAIL}`}>{EMAIL}<Arrow /></a><a className="contact-whatsapp" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"><WhatsApp /><span><small>LET’S TALK ON WHATSAPP</small>{WHATSAPP_NUMBER}</span><Arrow /></a><a className="contact-social" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer"><span className="social-icon"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".7" fill="currentColor" /></svg></span><div><span className="eyebrow">TIEROP DIGITAL ON INSTAGRAM</span><strong>@tieropdigital</strong></div><Arrow /></a></aside><ContactForm /></div></main>;
}
