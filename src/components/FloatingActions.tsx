"use client";

import { useEffect, useState } from "react";
import { ArrowUp, MessageCircle, Phone } from "lucide-react";
import { profile } from "@/data/profile";

const whatsappMessage = encodeURIComponent("Hello Gideon, I visited your portfolio and would like to get in touch with you.");

export function FloatingActions() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function scrollToTop() {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  }

  return <div className="floating-actions">
    {showBackToTop && <button className="floating-top" type="button" onClick={scrollToTop} aria-label="Back to top" title="Back to top"><ArrowUp size={20} /></button>}
    <a className="floating-whatsapp" href={`${profile.whatsappUrl}?text=${whatsappMessage}`} target="_blank" rel="noreferrer" aria-label="Chat with Gideon on WhatsApp"><MessageCircle size={25} aria-hidden="true" /><Phone className="floating-phone" size={12} aria-hidden="true" /><span className="floating-tooltip">Chat on WhatsApp</span></a>
  </div>;
}
