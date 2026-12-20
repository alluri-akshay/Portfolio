import { PortfolioSchema } from "./components/structured-data";
import { pageMetadata } from "./lib/metadata";
import { AboutSection } from "./components/about";
import { ContactSection } from "./components/contact";
import { CredentialsSection } from "./components/credentials";
import { ExperienceSection } from "./components/experience";
import { Hero } from "./components/hero";
import { SelectedWork } from "./components/project-card";
import { SiteFooter } from "./components/site-footer";
import { SiteNavigation } from "./components/site-navigation";
import { credentials, experiences, profile, projects, skillGroups } from "./content/portfolio";

export const metadata = pageMetadata(
  "Alluri Akshay | Software Developer",
  "Alluri Akshay builds responsive web applications and browser automation with React and JavaScript. Explore projects, experience and contact details.",
);

export default function Home() {
  return <>
    <SiteNavigation profile={profile} home />
    <main id="main-content" tabIndex={-1}>
      <Hero profile={profile} />
      <SelectedWork projects={projects} />
      <div className="sectionDivider shell" aria-hidden="true" />
      <ExperienceSection experiences={experiences} />
      <div className="sectionDivider shell" aria-hidden="true" />
      <AboutSection profile={profile} skillGroups={skillGroups} />
      <div className="sectionDivider shell" aria-hidden="true" />
      <CredentialsSection credentials={credentials} />
      <ContactSection profile={profile} />
      <PortfolioSchema />
    </main>
    <SiteFooter profile={profile} />
  </>;
}
