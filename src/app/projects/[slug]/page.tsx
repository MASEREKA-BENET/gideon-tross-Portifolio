import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import { projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  const relatedProjects = (project.relatedProjects ?? []).map((relatedSlug) => projects.find((item) => item.slug === relatedSlug)).filter((item) => item !== undefined);

  return (
    <main className="detail-page">
      <div className="container">
        <Link href="/#projects" className="detail-back"><ArrowLeft size={16} /> Back to projects</Link>
        <p className="section-kicker">PROJECT DETAIL <span>{project.status.toUpperCase()}</span></p>
        <h1>{project.title}</h1>
        <p className="detail-subtitle">{project.subtitle}</p>
        <div className="detail-cover"><Image src={project.coverImage} alt={`${project.title} sign-in screen`} fill priority sizes="(max-width: 800px) 100vw, 80vw" /></div>

        <section className="detail-copy">
          <h2>Overview</h2><p>{project.overview}</p>
          <h2>The problem</h2><p>{project.problem}</p>
          <h2>Solution</h2><p>{project.solution}</p>
          <h2>Role & contributions</h2><p>{project.contributions}</p>
          <h2>Features</h2><ul>{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
          <h2>Technologies</h2><div className="detail-technologies">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
          <p className="detail-status">Project status: {project.status}</p>
          <div className="detail-links">
            {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer">Visit live system <ArrowUpRight size={15} /></a>}
            {project.sourceUrl && <a href={project.sourceUrl} target="_blank" rel="noreferrer"><Github size={15} /> View source code</a>}
          </div>
          {project.gallery.length > 0 && <><h2>Project screenshot</h2><div className="detail-gallery">{project.gallery.map((image, index) => <div className="detail-gallery-image" key={image}><Image src={image} alt={`${project.title} screenshot ${index + 1}`} fill sizes="(max-width: 760px) 90vw, 50vw" /></div>)}</div></>}
          <h2>Related projects</h2>
          {relatedProjects.length > 0 ? <ul>{relatedProjects.map((related) => <li key={related.slug}><Link href={`/projects/${related.slug}`}>{related.title}</Link></li>)}</ul> : <p>More confirmed projects will be added here as they become available.</p>}
        </section>
      </div>
    </main>
  );
}
