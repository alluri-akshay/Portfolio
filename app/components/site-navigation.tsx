import Link from "next/link";
import { MobileNavigation } from "./mobile-navigation";
import { SectionLinks } from "./section-navigation";
import { ThemeControl } from "./theme-preferences";
import styles from "./site-navigation.module.css";

export function SiteNavigation({ home = false }: { home?: boolean }) {
  return (
    <header className={`siteHeader ${styles.header}`}>
      <nav className="nav shell" aria-label="Main navigation">
        <Link className={styles.identity} href="/" aria-label="Alluri Akshay home">
          <span className={styles.monogram} aria-hidden="true">AA</span>
          <span className={styles.name}>Alluri Akshay</span>
        </Link>
        <div className="desktopNavigation">
          <div className="navLinks">
            <SectionLinks home={home} />
          </div>
          <div className={styles.utilities}>
            <ThemeControl />
          </div>
        </div>
        <MobileNavigation home={home} />
      </nav>
    </header>
  );
}
