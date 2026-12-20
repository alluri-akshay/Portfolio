import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, CodeXml } from "./icons";
import type { Project } from "../content/portfolio";
import { PageArrival } from "./motion";
import styles from "./case-study.module.css";

function ProjectPreview({ project }: { project: Project }) {
  return project.images?.map((image, index) => (
    <figure className={styles.figure} key={image.src}>
      <div className={styles.frame}>
        <Image src={image.src} alt={image.alt} width={image.width} height={image.height}
          loading={index === 0 ? "eager" : "lazy"} unoptimized />
      </div>
      <figcaption>{image.caption ?? image.alt}</figcaption>
    </figure>
  ));
}

function ProjectActions({ project }: { project: Project }) {
  return <div className={styles.actions}>
    {project.demoUrl && (
      <a href={project.demoUrl} target="_blank" rel="noreferrer">
        Live demo <ArrowUpRight size={16} aria-hidden="true" />
      </a>
    )}
    {project.repositoryUrl && (
      <a href={project.repositoryUrl} target="_blank" rel="noreferrer">
        <CodeXml size={16} aria-hidden="true" /> View code<span className="srOnly"> on GitHub</span>
      </a>
    )}
  </div>;
}

export function CaseStudy({ project, nextProject }: { project: Project; nextProject: Project }) {
  const introduction = project.caseStudy.find(section => section.id === "problem");
  const sections = project.caseStudy.filter(section => section !== introduction);
  const allProjects = <Link className={styles.back} href="/projects">
    <ArrowLeft size={16} aria-hidden="true" /> All projects
  </Link>;

  return <article className={`${styles.page} shell`} data-tone={project.tone} id="top">
    <div className={styles.utility}>
      {allProjects}
      <nav aria-label="Case study contents">
        {project.caseStudy.map(section => (
          <a key={section.id} href={`#case-${section.id}`}>{section.title}</a>
        ))}
      </nav>
    </div>

    <PageArrival as="header" identity={project.slug}>
      <div className={styles.intro} id="case-problem">
        <div className={styles.media}><ProjectPreview project={project} /></div>
        <div>
          <p className={styles.category}><span>{project.number}</span>{project.kind}</p>
          <h1 tabIndex={-1}>{project.title}</h1>
          <p className={styles.summary}>{introduction?.body ?? project.summary}</p>
          <ProjectActions project={project} />
        </div>
      </div>
    </PageArrival>

    {sections.map(section => (
      <section data-reveal="" className={styles.section} aria-labelledby={`case-${section.id}`} key={section.id}>
        <h2 id={`case-${section.id}`}>{section.title}</h2>
        {section.id === "contribution" && <p className={styles.role}>{project.contribution}</p>}
        {section.body && <p>{section.body}</p>}
        {section.bullets && (
          <ul className={styles.work}>
            {section.bullets.map(bullet => (
              <li key={bullet}><Check size={16} aria-hidden="true" />{bullet}</li>
            ))}
          </ul>
        )}
        {section.id === "contribution" && (
          <ul className={styles.stack} aria-label="Built with">
            {project.technologies.map(technology => <li key={technology}>{technology}</li>)}
          </ul>
        )}
        {section.decisions && (
          <dl className={styles.decisions}>
            {section.decisions.map(decision => (
              <div key={decision.choice}>
                <dt>{decision.choice}</dt>
                <dd>{decision.reason}</dd>
                {decision.tradeoff && <dd>{decision.tradeoff}</dd>}
              </div>
            ))}
          </dl>
        )}
      </section>
    ))}
    <nav className={styles.next} aria-label="Project navigation">
      {allProjects}
      <Link className={styles.nextProject} href={`/projects/${nextProject.slug}`}>
        <span>Next project</span>
        <strong>{nextProject.title}<ArrowRight size={19} aria-hidden="true" /></strong>
      </Link>
    </nav>
  </article>;
}
