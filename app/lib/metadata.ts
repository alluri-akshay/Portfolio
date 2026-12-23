import type { Metadata } from "next";
import { profile, type Project } from "../content/portfolio";
import { siteUrl } from "./site-origin";

export const portfolioTitle = "Alluri Akshay | Software Developer Portfolio";
export const portfolioDescription = "Explore Alluri Akshay's software developer portfolio, including React projects, browser automation experience at SuperCommands, technical skills, and resume.";

const shareImage = {
  url: siteUrl("/alluri-akshay-sapphire.jpg"),
  type: "image/jpeg",
  width: 1200,
  height: 630,
  alt: "Alluri Akshay, Software Developer, in a Midnight Sapphire design with the AA monogram",
};

export function pageMetadata(title: string, description: string, path = "/", project?: Project): Metadata {
  const preview = project?.images?.[0];
  const image = preview ? {
    url: siteUrl(preview.src),
    type: preview.src.endsWith(".png") ? "image/png" : "image/jpeg",
    width: preview.width,
    height: preview.height,
    alt: preview.alt,
  } : shareImage;
  const googleVerification = process.env.GOOGLE_SITE_VERIFICATION?.trim();

  return {
    title,
    description,
    authors: [{ name: profile.name }],
    // Section routes scroll to anchors in the same complete portfolio document.
    alternates: { canonical: project ? siteUrl(path) : siteUrl() },
    robots: "index, follow, max-image-preview:large",
    icons: { icon: { url: "/favicon.svg", type: "image/svg+xml", sizes: "any" } },
    ...(googleVerification ? { verification: { google: googleVerification } } : {}),
    openGraph: {
      title,
      description,
      type: project ? "article" : "website",
      siteName: profile.name,
      locale: "en_IN",
      url: siteUrl(path),
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
