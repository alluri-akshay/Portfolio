import type { Profile, SkillGroup } from "../content/portfolio";
import { Reveal } from "./motion";
import { SkillIcon } from "./skill-icon";
import styles from "@/app/components/profile-sections.module.css";

export function AboutSection({ profile, skillGroups, standalone = false }: { profile: Profile; skillGroups: SkillGroup[]; standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  const company = "SuperCommands";
  const companyIndex = profile.about.indexOf(company);
  return <section className={`${styles.about} shell`} id="about" aria-labelledby="about-title">
    <Reveal className={styles.heading}><Heading id="about-title" tabIndex={standalone ? -1 : undefined}>About & skills</Heading></Reveal>
    <div className={styles.aboutLayout}>
      <Reveal className={styles.intro}>
        <p className={styles.lead}>I’m Alluri Sri Akshay Satya Srinivas, a software developer who builds responsive web apps and browser automation.</p>
        <p>{companyIndex < 0 ? profile.about : <>{profile.about.slice(0, companyIndex)}<a className={styles.companyLink} href="https://supercommands.com/" target="_blank" rel="noreferrer">{company}</a>{profile.about.slice(companyIndex + company.length)}</>}</p>
        <ul className={styles.focusList}>
          <li><strong>Frontend development</strong><span>Responsive interfaces and reusable React components.</span></li>
          <li><strong>Browser extensions</strong><span>Browser automation and Chrome integrations.</span></li>
          <li><strong>Software development</strong><span>Code reviews and collaborative GitHub workflows.</span></li>
        </ul>
      </Reveal>
      <Reveal className={styles.skillsPanel}>
        <h3 className={styles.skillsTitle}>Technical skills</h3>
        <div className={styles.skillsGrid} data-stagger="">
          {skillGroups.map(group => (
            <div className={styles.skillGroup} key={group.title}>
              <h4>{group.title}</h4>
              <ul className={styles.skillList} aria-label={`${group.title} technologies`}>
                {group.skills.map(skill => <li key={skill}><SkillIcon skill={skill} /><span>{skill}</span></li>)}
              </ul>
            </div>
          ))}
        </div>
      </Reveal>
    </div>
  </section>;
}
