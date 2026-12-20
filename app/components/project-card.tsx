import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CodeXml } from "./icons";
import type { Project } from "../content/portfolio";
import { Reveal } from "./motion";
import { WorkPreview } from "./work-preview";
import styles from "./selected-work.module.css";

export function ProjectLinks({ project }: { project: Project }) {
  return <div className={styles.actions}>
    <Link className={styles.primary} href={`/projects/${project.slug}`} aria-label={`View ${project.title} project`}>
      View project <ArrowRight size={16} aria-hidden="true" />
    </Link>
    <div className={styles.external}>
      {project.demoUrl && <a href={project.demoUrl} target="_blank" rel="noreferrer">
        Live demo <ArrowUpRight size={14} aria-hidden="true" /><span className="srOnly"> for {project.title}</span>
      </a>}
      {project.repositoryUrl && <a href={project.repositoryUrl} target="_blank" rel="noreferrer" aria-label={`View ${project.title} on GitHub`}>
        <CodeXml size={15} aria-hidden="true" /> GitHub
      </a>}
    </div>
  </div>;
}

export function ProjectCard({ project, featured }: { project: Project; featured: boolean }) {
  const image = project.images?.[0];
  const href = `/projects/${project.slug}`;
  return <article data-reveal="" id={`work-${project.slug}`} data-project={project.slug} data-tone={project.tone} className={styles.chapter} aria-labelledby={`title-${project.slug}`}>
    <div className={styles.intro}>
      <div className={styles.meta}>
        <span>{project.number}</span>{project.kind}
        {featured && <strong>Featured</strong>}
      </div>
      <h3 id={`title-${project.slug}`}><Link href={href}>{project.title}</Link></h3>
      <p className={styles.summary}>{project.cardSummary ?? project.summary}</p>
    </div>
    {image && <figure className={styles.figure}>
      <Link className={`projectImage ${styles.imageLink}`} href={href} aria-label={`View ${project.title} project details`}>
        <WorkPreview>
          <Image src={image.src} alt={image.alt} width={image.width} height={image.height} unoptimized />
        </WorkPreview>
      </Link>
      {project.slug === "auto-auth" && <figcaption>Preview shows a landing-page concept</figcaption>}
    </figure>}
    <dl className={styles.facts}>
      <div><dt>My role</dt><dd>{project.contribution}</dd></div>
      <div><dt className="srOnly">Built with</dt><dd>
        <ul className={styles.stack}>{project.technologies.map(tech => <li key={tech}>{tech}</li>)}</ul>
      </dd></div>
    </dl>
    <ProjectLinks project={project} />
  </article>;
}

export function SelectedWork({ projects, standalone = false }: { projects: Project[]; standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  const featured = projects.find(project => project.slug === "career-nexus");
  const ordered = featured ? [featured, ...projects.filter(project => project !== featured)] : projects;
  return <section className={`${styles.section} shell`} id="work" aria-labelledby="work-title">
    <header className={styles.heading}>
      <div>
        <Reveal><Heading id="work-title" tabIndex={standalone ? -1 : undefined}>Projects</Heading></Reveal>
        <p>What I built and how it works.</p>
      </div>
      <nav className={styles.index} aria-label="Jump to project">
        {ordered.map(project => <a key={project.slug} href={`#work-${project.slug}`}>
          <span>{project.number}</span>{project.title}
        </a>)}
      </nav>
    </header>
    <div className={styles.stories}>
      {ordered.map(project => <ProjectCard project={project} featured={project === featured} key={project.slug} />)}
    </div>
  </section>;
}
