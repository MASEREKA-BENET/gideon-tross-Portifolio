import Link from "next/link";
import { ArrowUp, Github, MapPin } from "lucide-react";
import { navigation, profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main"><div className="footer-brand-block"><Link href="#home" className="brand">{profile.brand}<span aria-hidden="true">✳</span></Link><p className="footer-name">MUHINDO GIDEON</p><p>Frontend Developer</p><p className="footer-tagline">{profile.tagline}</p></div>
          <div className="footer-column"><span className="footer-label">EXPLORE</span>{navigation.filter(({ label }) => ["About", "Skills", "Projects", "Contact"].includes(label)).map(({ href, label }) => <Link href={href} key={href}>{label}</Link>)}</div>
          <div className="footer-column"><span className="footer-label">FIND ME</span><span className="footer-location"><MapPin size={14} /> {profile.location}</span><a href={profile.github} target="_blank" rel="noreferrer"><Github size={14} /> GitHub</a><a href={profile.whatsappUrl} target="_blank" rel="noreferrer">WhatsApp ↗</a></div>
          <a href="#home" className="back-top" aria-label="Back to top"><ArrowUp size={18} /></a>
        </div>
        <div className="footer-bottom"><span>{profile.footer}</span><span>DESIGNED TO KEEP GROWING <i>✳</i></span></div>
      </div>
    </footer>
  );
}
