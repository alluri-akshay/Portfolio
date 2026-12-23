import type { Profile } from "../content/portfolio";
import { CopyEmail } from "./copy-email";
import { Reveal } from "./motion";
import styles from "./contact.module.css";

export function ContactSection({ profile, standalone = false }: { profile: Profile; standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section className={`contact ${styles.section}`} id="contact" aria-labelledby="contact-title">
      <div className={`shell ${styles.inner}`}>
        <Reveal className={styles.layout}>
          <div className={styles.copy}>
            <Heading id="contact-title" tabIndex={standalone ? -1 : undefined}>Let&apos;s connect.</Heading>
            <p className={styles.description}>Open to new opportunities and collaborations.</p>
          </div>
          <div className={styles.emailRow}>
            <a className={styles.emailLink} href={`mailto:${profile.email}`}>{profile.email}</a>
            <CopyEmail email={profile.email} compact />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
