import { credentials, profile, skillGroups, type Project } from "../content/portfolio";
import { portfolioDescription, portfolioTitle, siteLastModified } from "../lib/metadata";
import { siteUrl } from "../lib/site-origin";

const degree = credentials.find(item => item.kind === "education");
const certifications = credentials.filter(item => item.kind === "certification");
const knowsAbout = Array.from(new Set([
  ...skillGroups.flatMap(group => group.skills),
  "Responsive web development",
  "Browser automation",
]));

const person = {
  "@type": "Person",
  "@id": siteUrl() + "#person",
  name: profile.name,
  alternateName: [
    "Alluri Sri Akshay Satya Srinivas",
    "Sri Akshay Satya Srinivas Alluri",
    "Akshay Alluri",
  ],
  url: siteUrl(),
  image: siteUrl("/alluri-akshay-sapphire.jpg"),
  jobTitle: profile.role,
  description: profile.introduction,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Rajahmundry",
    addressRegion: "Andhra Pradesh",
    addressCountry: "IN",
  },
  ...(degree ? { alumniOf: { "@type": "CollegeOrUniversity", name: degree.institution } } : {}),
  ...(certifications.length ? {
    hasCredential: certifications.map(cert => ({
      "@type": "EducationalOccupationalCredential",
      name: cert.title,
      recognizedBy: { "@type": "Organization", name: cert.institution },
    })),
  } : {}),
  knowsAbout,
  sameAs: [
    ...profile.socials.map(link => link.url),
    "https://leetcode.com/u/alluriakshay/",
    "https://www.hackerrank.com/profile/alluriakshay878",
  ],
};

function JsonLd({ graph }: { graph: object[] }) {
  const data = { "@context": "https://schema.org", "@graph": graph };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function PortfolioSchema() {
  return <JsonLd graph={[
    person,
    { "@type": "WebSite", "@id": siteUrl() + "#website", name: profile.name, alternateName: ["Alluri Akshay Portfolio", new URL(siteUrl()).hostname], url: siteUrl(), inLanguage: "en-IN", publisher: { "@id": person["@id"] } },
    { "@type": "ProfilePage", "@id": siteUrl() + "#profile", name: portfolioTitle, description: portfolioDescription, url: siteUrl(), inLanguage: "en-IN", dateModified: siteLastModified, mainEntity: { "@id": person["@id"] }, isPartOf: { "@id": siteUrl() + "#website" } },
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
