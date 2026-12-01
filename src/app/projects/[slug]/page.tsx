import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  return <main className="detail-page"><div className="container"><Link href="/#projects" className="detail-back"><ArrowLeft size={16} /> Back to projects</Link><p className="section-kicker">PROJECT DETAIL</p><h1>{project.title}</h1><p className="detail-subtitle">{project.subtitle}</p><div className="detail-cover">{project.coverImage ? <span>{project.coverImage}</span> : "PROJECT COVER IMAGE"}</div><section className="detail-copy"><h2>Overview</h2><p>{project.overview}</p><h2>The problem</h2><p>{project.problem}</p><h2>Solution</h2><p>{project.solution}</p><h2>Role & contributions</h2><p>{project.contributions}</p><h2>Features</h2><ul>{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul><h2>Technologies</h2><p>{project.technologies.join(" · ")}</p><p>Status: {project.status}</p><div className="detail-links">{project.liveUrl && <a href={project.liveUrl}>Live website ↗</a>}{project.sourceUrl && <a href={project.sourceUrl}>GitHub/source code ↗</a>}</div><h2>Gallery</h2><div className="detail-gallery">{project.gallery.map((image) => <div key={image}>{image}</div>)}</div><h2>Related projects</h2><Link href="/#projects">See all projects</Link></section></div></main>;
}
