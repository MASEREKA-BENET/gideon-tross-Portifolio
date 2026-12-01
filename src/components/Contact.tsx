"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Github, MapPin, MessageCircle, Send } from "lucide-react";
import { profile } from "@/data/profile";

type FormStatus = { kind: "idle" | "sending" | "success" | "error"; message: string };

export function Contact() {
  const [status, setStatus] = useState<FormStatus>({ kind: "idle", message: "" });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form).entries());
    setStatus({ kind: "sending", message: "Sending your message…" });
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = await response.json() as { error?: string };
      if (!response.ok) throw new Error(result.error || "Your message could not be sent. Please try again.");
      setStatus({ kind: "success", message: "Your message was delivered. Thank you for reaching out." });
      form.reset();
    } catch (error) {
      setStatus({ kind: "error", message: error instanceof Error ? error.message : "Your message could not be sent. Please try again." });
    }
  }

  return (
    <section className="section-wrap section-contact" id="contact">
      <div className="container">
        <div className="contact-heading"><div><div className="section-kicker"><span>LET’S MAKE SOMETHING USEFUL</span><span>07 — 05</span></div><h2>Have a project<br />or opportunity? <em>Let’s talk.</em></h2><p>I’m open to collaborations and thoughtful conversations about technology.</p></div><a className="contact-orbit" href={profile.whatsappUrl} target="_blank" rel="noreferrer" aria-label="Message Gideon on WhatsApp"><MessageCircle size={25} /><span>START A CONVERSATION</span><ArrowRight size={18} /></a></div>
        <div className="contact-grid">
          <div className="contact-details">
            <a href={profile.whatsappUrl} target="_blank" rel="noreferrer" className="contact-detail"><span className="contact-detail-icon"><MessageCircle size={18} /></span><span><small>WHATSAPP</small><strong>{profile.whatsapp}</strong></span><ArrowRight size={16} /></a>
            <div className="contact-detail"><span className="contact-detail-icon"><MapPin size={18} /></span><span><small>FIND ME</small><strong>{profile.location}</strong></span></div>
            <a href={profile.github} target="_blank" rel="noreferrer" className="contact-detail"><span className="contact-detail-icon"><Github size={18} /></span><span><small>GITHUB</small><strong>TROSS617</strong></span><ArrowRight size={16} /></a>
            <div className="contact-detail contact-muted"><span className="contact-detail-icon">@</span><span><small>EMAIL</small><strong>Not supplied yet</strong></span></div>
            <p className="contact-note">The contact form will be enabled when a recipient email and secure email-service configuration are provided.</p>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row"><label>Name<input name="name" autoComplete="name" required minLength={2} maxLength={80} placeholder="Your name" /></label><label>Email<input name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" /></label></div>
            <label>Subject<input name="subject" required minLength={3} maxLength={120} placeholder="What would you like to discuss?" /></label>
            <label>Message<textarea name="message" required minLength={10} maxLength={4000} rows={4} placeholder="Write your message here…" /></label>
            <label className="honeypot" aria-hidden="true">Company<input name="company" tabIndex={-1} autoComplete="off" /></label>
            <button className="button form-submit" type="submit" disabled={status.kind === "sending"}>{status.kind === "sending" ? "Sending…" : <>Send a message <Send size={15} /></>}</button>
            <p className={`form-status form-status-${status.kind}`} role="status" aria-live="polite">{status.message || "Messages are delivered securely once email setup is complete."}</p>
          </form>
        </div>
      </div>
    </section>
  );
}
