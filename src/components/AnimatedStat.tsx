"use client";

import { useEffect, useRef, useState } from "react";

export function AnimatedStat({ value }: { value: number | null }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value === null ? "—" : String(value));

  useEffect(() => {
    if (value === null || !ref.current) return;
    const element = ref.current;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setDisplay(String(value));
        return;
      }
      setDisplay("0");
      const startedAt = performance.now();
      const duration = 650;
      const animate = (now: number) => {
        const progress = Math.min((now - startedAt) / duration, 1);
        setDisplay(String(Math.round(value * progress)));
        if (progress < 1) window.requestAnimationFrame(animate);
      };
      window.requestAnimationFrame(animate);
    }, { threshold: 0.35 });
    observer.observe(element);
    return () => observer.disconnect();
  }, [value]);

  return <span ref={ref} className="stat-number">{display}</span>;
}
