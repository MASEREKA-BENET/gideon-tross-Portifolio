"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navigation, profile } from "@/data/profile";
import { ThemeToggle } from "@/components/ThemeToggle";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = navigation.map(({ href }) => document.querySelector(href)).filter((item): item is Element => Boolean(item));
    const observer = new IntersectionObserver((entries) => {
      const current = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (current?.target.id) setActive(current.target.id);
    }, { rootMargin: "-22% 0px -62% 0px", threshold: [0, 0.15, 0.4, 0.7] });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  function closeMenu() { setMenuOpen(false); }

  return (
    <header className="site-header">
      <nav className="nav-shell container" aria-label="Main navigation">
        <Link href="#home" className="brand" aria-label={`${profile.name} home`} onClick={closeMenu}>{profile.brand}<span aria-hidden="true">✳</span></Link>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <div className={`nav-content ${menuOpen ? "nav-content-open" : ""}`}>
          <div className="nav-links">
            {navigation.map(({ label, href }) => <Link key={href} href={href} onClick={closeMenu} className={active === href.slice(1) ? "active" : ""}>{label}</Link>)}
          </div>
          <div className="nav-actions"><ThemeToggle /><Link href="#contact" className="button button-small" onClick={closeMenu}>Contact Me <span aria-hidden="true">↗</span></Link></div>
        </div>
      </nav>
    </header>
  );
}
