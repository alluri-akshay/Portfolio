import { profile, type Project } from "../content/portfolio";
import { portfolioDescription, portfolioTitle } from "../lib/metadata";
import { siteUrl } from "../lib/site-origin";

const person = {
  "@type": "Person",
  "@id": siteUrl() + "#person",
  name: profile.name,
  url: siteUrl(),
  jobTitle: profile.role,
  description: profile.introduction,
  knowsAbout: ["React", "JavaScript", "Chrome extension APIs", "Responsive web development", "Browser automation"],
  sameAs: profile.socials.map(link => link.url),
};

function JsonLd({ graph }: { graph: object[] }) {
  const data = { "@context": "https://schema.org", "@graph": graph };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function PortfolioSchema() {
  return <JsonLd graph={[
    person,
    { "@type": "WebSite", "@id": siteUrl() + "#website", name: profile.name, alternateName: "Alluri Akshay Portfolio", url: siteUrl(), publisher: { "@id": person["@id"] } },
    { "@type": "ProfilePage", "@id": siteUrl() + "#profile", name: portfolioTitle, description: portfolioDescription, url: siteUrl(), mainEntity: { "@id": person["@id"] }, isPartOf: { "@id": siteUrl() + "#website" } },
  ]} />;
}

export function ProjectSchema({ project }: { project: Project }) {
  const url = siteUrl(`/projects/${project.slug}`);
  return <JsonLd graph={[
    person,
    {
      "@type": "Article",
      url,
      mainEntityOfPage: url,
      headline: project.title,
      description: project.overview,
      author: { "@id": person["@id"] },
      image: project.images?.map(image => siteUrl(image.src)),
      keywords: project.technologies,
    },
  ]} />;
}
