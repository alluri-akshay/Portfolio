import Image from "next/image";
import { Braces, Database, HardDrive } from "./icons";
import { SocialBrandIcon } from "./social-brand-icon";
import styles from "./profile-sections.module.css";

// Original SVG artwork from Devicon v2.16.0 (MIT), stored locally in public/skills.
const brandIcons: Record<string, string> = {
  "React.js": "react",
  "Tailwind CSS": "tailwindcss",
  Java: "java",
  JavaScript: "javascript",
  "Chrome extension APIs": "chrome",
  Git: "git",
  Vite: "vitejs",
};

export function SkillIcon({ skill }: { skill: string }) {
  const brand = brandIcons[skill];

  if (brand) {
    return <Image src={`/skills/${brand}.svg`} className={styles.skillIcon} alt="" width={20} height={20} unoptimized />;
  }

  if (skill === "React Router") {
    return <>
      <Image src="/skills/reactrouter.svg" className={`${styles.skillIcon} ${styles.routerLight}`} alt="" width={20} height={20} unoptimized />
      <Image src="/skills/reactrouter-dark.svg" className={`${styles.skillIcon} ${styles.routerDark}`} alt="" width={20} height={20} unoptimized />
    </>;
  }

  if (skill === "GitHub") return <SocialBrandIcon name="GitHub" className={styles.skillIcon} />;
  if (skill === "Vercel") return <span className={`${styles.skillIcon} ${styles.vercelIcon}`} aria-hidden="true" />;

  if (skill === "SQL") return <Database className={styles.skillIcon} aria-hidden="true" />;
  if (skill === "Chrome Storage") return <HardDrive className={styles.skillIcon} aria-hidden="true" />;
  if (skill === "localStorage") return <Braces className={styles.skillIcon} aria-hidden="true" />;

  return null;
}
