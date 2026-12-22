import Image from "next/image";
import { ArrowUpRight, CodeXml } from "./icons";
import type { Project } from "../content/portfolio";
import { Reveal } from "./motion";
import styles from "./selected-work.module.css";

export function ProjectLinks({ project }: { project: Project }) {
  return <div className={styles.actions}>
    {project.demoUrl && <a className={styles.demoLink} href={project.demoUrl} target="_blank" rel="noreferrer">
      Live demo <ArrowUpRight size={14} aria-hidden="true" /><span className="srOnly"> for {project.title}</span>
    </a>}
    {project.repositoryUrl && <a className={styles.repositoryLink} href={project.repositoryUrl} target="_blank" rel="noreferrer" aria-label={`View ${project.title} on GitHub`}>
      <CodeXml size={15} aria-hidden="true" /> GitHub
    </a>}
  </div>;
}

export function ProjectCard({ project }: { project: Project }) {
  const image = project.images?.[0];
  return <article data-reveal="" id={`work-${project.slug}`} data-project={project.slug} className={styles.chapter} aria-labelledby={`title-${project.slug}`}>
    {image && <figure className={styles.figure}>
      <Image src={image.src} alt={image.alt} width={image.width} height={image.height} unoptimized />
    </figure>}
    <div className={styles.intro}>
      <h3 id={`title-${project.slug}`}>{project.title}</h3>
      <p className={styles.summary}>{project.cardSummary ?? project.summary}</p>
    </div>
    <ul className={styles.stack} aria-label={`${project.title} technology stack`}>{project.technologies.map(tech => <li key={tech}>{tech}</li>)}</ul>
    <ProjectLinks project={project} />
  </article>;
}

export function SelectedWork({ projects, standalone = false }: { projects: Project[]; standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  const featured = projects.find(project => project.slug === "career-nexus");
  const ordered = featured ? [featured, ...projects.filter(project => project !== featured)] : projects;
  return <section className={`${styles.section} shell`} id="work" aria-labelledby="work-title">
    <header className={styles.heading}>
      <Reveal><Heading id="work-title" tabIndex={standalone ? -1 : undefined}>Projects</Heading></Reveal>
    </header>
    <div className={styles.stories}>
      {ordered.map(project => <ProjectCard project={project} key={project.slug} />)}
    </div>
  </section>;
}
