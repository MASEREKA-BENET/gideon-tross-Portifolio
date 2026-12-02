import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Github } from "lucide-react";
import type { Project } from "@/data/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card project-populated">
      <Link href={`/projects/${project.slug}`} className="project-preview" aria-label={`View details for ${project.title}`}>
        <Image src={project.coverImage} alt={`${project.title} sign-in screen`} fill sizes="(max-width: 760px) 90vw, 33vw" />
        <span className="project-live-badge"><span /> {project.status}</span>
      </Link>
      <div className="project-info">
        <div className="project-card-top"><span>01 / BUILT</span><span>WEB APPLICATION</span></div>
        <h3>{project.title}</h3>
        <p>{project.subtitle}</p>
        <div className="project-tech-list">{project.technologies.slice(0, 4).map((technology) => <span key={technology}>{technology}</span>)}</div>
        <div className="project-actions">
          <Link href={`/projects/${project.slug}`} className="project-action project-detail-action">Project details <ArrowUpRight size={14} /></Link>
          {project.sourceUrl && <a href={project.sourceUrl} target="_blank" rel="noreferrer" className="project-action" aria-label={`View ${project.title} source code on GitHub`}><Github size={14} /> Source code</a>}
          {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer" className="project-action project-live-action" aria-label={`Visit the live ${project.title}`} >Live site <ArrowUpRight size={14} /></a>}
        </div>
      </div>
    </article>
  );
}
