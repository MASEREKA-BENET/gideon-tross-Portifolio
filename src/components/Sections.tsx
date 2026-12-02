import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Code2, GraduationCap, MapPin, MoveUpRight, Sparkles } from "lucide-react";
import { profile } from "@/data/profile";
import { educationEntries } from "@/data/education";
import { skillGroups } from "@/data/skills";
import { services } from "@/data/services";
import { projectPlaceholders, projects } from "@/data/projects";
import { certificates } from "@/data/certificates";
import { Reveal } from "@/components/Reveal";
import { CertificateGallery } from "@/components/CertificateGallery";
import { ProjectCard } from "@/components/ProjectCard";
import { TechnologyToolkit } from "@/components/TechnologyToolkit";
import { PortfolioStats } from "@/components/PortfolioStats";

export function Hero() {
  return (
    <section className="hero-section section-wrap" id="home">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> Available to learn & collaborate <span className="eyebrow-divider">/</span> Kasese, Uganda</p>
          <p className="hero-greeting">HELLO, I’M</p>
          <h1>Gideon<br /><span>Tross</span><i>.</i></h1>
          <p className="hero-role">Frontend Developer <span className="role-line" /></p>
          <p className="hero-intro">{profile.intro}</p>
          <ul className="hero-highlights" aria-label="Professional highlights">{profile.highlights.map((highlight) => <li key={highlight}><span aria-hidden="true">✳</span>{highlight}</li>)}</ul>
          <div className="hero-buttons">
            <Link className="button" href="#projects">View my projects <ArrowRight size={16} /></Link>
            <span className="button button-outline button-disabled" aria-disabled="true" title="CV file has not been supplied">Download my CV <span className="pending-label">Coming soon</span></span>
          </div>
          <div className="hero-socials">
            <span>LET’S CONNECT</span>
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="Gideon on GitHub">GH</a>
            <a href={profile.whatsappUrl} target="_blank" rel="noreferrer" aria-label="Contact Gideon on WhatsApp">WA</a>
            <a href="#contact" aria-label="Go to contact section">↗</a>
          </div>
        </div>
        <Reveal className="hero-visual-wrap">
          <div className="hero-visual">
            <div className="portrait-frame"><Image src={profile.photo} alt="Portrait of Gideon Tross" fill priority sizes="(max-width: 800px) 82vw, 42vw" className="portrait-image" /></div>
            <div className="portrait-wash" />
            <div className="portrait-caption"><span>01 — 05</span><strong>BUILT WITH INTENTION</strong></div>
            <div className="portrait-stamp"><span>GT</span><Sparkles size={15} /></div>
            <div className="portrait-edge" />
          </div>
          <a className="scroll-hint" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
        </Reveal>
      </div>
      <div className="hero-bottom container"><span>FRONTEND DEVELOPER</span><span>CREATING WITH PURPOSE <i>✳</i> 2026</span></div>
    </section>
  );
}

function SectionIntro({ label, number, title, description }: { label: string; number: string; title: React.ReactNode; description?: string }) {
  return <div className="section-intro"><div className="section-kicker"><span>{label}</span><span>{number} — 05</span></div><h2>{title}</h2>{description && <p>{description}</p>}</div>;
}

export function About() {
  return (
    <section className="section-wrap section-about" id="about">
      <div className="container about-grid">
        <Reveal><SectionIntro label="A LITTLE ABOUT ME" number="01" title={<>Curious by nature.<br /><em>Developer by choice.</em></>} description="I’m building the skills to make technology practical, useful, and a little more human." /></Reveal>
        <Reveal className="about-copy" delay={100}>
          <div className="copy-rule" />
          {profile.about.map((paragraph, index) => <p key={index}>{index === 0 ? <>{paragraph.split("Gideon Tross")[0]}<strong>Gideon Tross</strong>{paragraph.split("Gideon Tross")[1]}</> : paragraph}</p>)}
          <div className="education-timeline-wrap">
            <div className="education-timeline-heading"><GraduationCap size={19} /><span>EDUCATION & LEARNING JOURNEY</span></div>
            <ol className="education-timeline">{educationEntries.map((entry) => <li key={entry.id}><span className="timeline-marker" aria-hidden="true" /><article><h3>{entry.qualification}</h3>{entry.institution && <p>{entry.institution}</p>}{entry.period && <span>{entry.period}</span>}{entry.details && <p>{entry.details}</p>}</article></li>)}</ol>
          </div>
        </Reveal>
      </div>
      <div className="container about-facts">
        <div className="fact-lead"><span className="section-kicker">02 — CURRENTLY</span><h3>Learning, building<br />& moving forward.</h3></div>
        <div className="fact-item"><span>01</span><div><b>Studying</b><p>Computer Science with Education</p></div></div>
        <div className="fact-item"><span>02</span><div><b>Based in</b><p><MapPin size={13} /> {profile.location}</p></div></div>
        <div className="fact-item"><span>03</span><div><b>Interested in</b><p>Frontend & useful software</p></div></div>
      </div>
      <div className="container"><PortfolioStats /></div>
    </section>
  );
}

export function Skills() {
  return (
    <section className="section-wrap section-skills" id="skills">
      <div className="container">
        <Reveal><SectionIntro label="SKILLS" number="02" title={<>Tools I’m <em>building with.</em></>} description="Technologies and ways of working I’m developing through study and hands-on practice." /></Reveal>
        <div className="skill-grid">{skillGroups.map((group, index) => <Reveal key={group.number} delay={index * 70}><article className="skill-card"><div className="card-kicker">{group.number} <span>— TOOLKIT</span></div><h3>{group.title}</h3><div className="skill-list">{group.skills.map((skill) => <div className="skill-row" key={skill.name}><div className="skill-label"><span>{skill.name}</span><small>{skill.level}% <i>temporary</i></small></div><div className="skill-track"><span style={{ width: `${skill.level}%` }} /></div></div>)}</div></article></Reveal>)}</div>
        <p className="note-line">* Percentage values are temporary placeholders and are not verified proficiency ratings.</p>
        <TechnologyToolkit />
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section className="section-wrap section-services" id="services">
      <div className="container">
        <Reveal><SectionIntro label="WHAT I CAN HELP WITH" number="03" title={<>My professional <em>services.</em></>} description="Practical digital and data solutions, built around people and real needs." /></Reveal>
        <div className="service-grid">{services.map(({ title, description, icon: Icon }, index) => <Reveal key={title} delay={index * 65}><article className="service-card"><div className="service-card-top"><span>0{index + 1} / 04</span><Icon size={23} strokeWidth={1.5} /></div><h3>{title}</h3><p>{description}</p><ArrowUpRight className="service-arrow" size={18} /></article></Reveal>)}</div>
        <div className="service-cta"><span>Have an idea that could make a difference?</span><Link href="#contact" className="button">Hire me <MoveUpRight size={16} /></Link></div>
      </div>
    </section>
  );
}

export function Projects() {
  return (
    <section className="section-wrap section-projects" id="projects">
      <div className="container">
        <Reveal><SectionIntro label="SELECTED WORK" number="04" title={<>Ideas made <em>tangible.</em></>} description={profile.projectIntro} /></Reveal>
        <div className="project-heading-line"><span>PROJECTS</span><span>{String(projects.length).padStart(2, "0")} CONFIRMED <i>—</i> {String(projectPlaceholders.length).padStart(2, "0")} SPACES RESERVED</span></div>
        <div className="project-grid">
          {projects.map((project) => <Reveal key={project.slug}><ProjectCard project={project} /></Reveal>)}
          {projectPlaceholders.map((item) => <Reveal key={`placeholder-${item}`}><article className="project-card project-placeholder" aria-label={`Project placeholder ${item}`}><div className="project-card-top"><span>{String(projects.length + item).padStart(2, "0")}</span><span>PROJECT DETAILS</span></div><div className="project-empty-art"><Code2 size={25} strokeWidth={1.25} /><span>SPACE FOR FUTURE WORK</span></div><div className="project-card-bottom"><h3>Project details coming soon</h3><span>↗</span></div></article></Reveal>)}
        </div>
        <p className="note-line">Confirmed project information is shown alongside placeholders for future work.</p>
      </div>
    </section>
  );
}

export function Certificates() {
  return (
    <section className="section-wrap section-certificates" id="certificates">
      <div className="container certificates-grid">
        <Reveal><SectionIntro label="CERTIFICATES & ACHIEVEMENTS" number="05" title={<>Recognition worth<br /><em>sharing.</em></>} description="A record of learning and milestones, added when the verified details are ready." /></Reveal>
        <Reveal className="certificate-placeholder" delay={100}><CertificateGallery certificates={certificates} /></Reveal>
      </div>
    </section>
  );
}

export function Testimonials() {
  return <section className="section-wrap section-testimonials" id="testimonials"><div className="container testimonial-inner"><Reveal><div className="section-kicker"><span>KIND WORDS</span><span>— 06</span></div><h2>Good work is<br /><em>a team effort.</em></h2><p>Genuine testimonials will be shared here when they’re available.</p><span className="coming-pill"><span /> TESTIMONIALS COMING SOON</span></Reveal></div></section>;
}
