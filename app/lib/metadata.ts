import type { Metadata } from "next";
import { profile, type Project } from "../content/portfolio";
import { siteUrl } from "./site-origin";

export const portfolioTitle = "Alluri Akshay | Software Developer Portfolio";
export const portfolioDescription = "Explore Alluri Akshay's software developer portfolio, including React projects, browser automation experience at SuperCommands, technical skills, and resume.";
export const siteLastModified = "2026-12-23T11:20:12+05:30";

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
  const googleVerification = process.env.GOOGLE_SITE_VERIFICATION?.trim() || "NyJSPeqP3ML6Ccs00-8jyx8D_2g4Vbf71NOBiLv-QVM";

  return {
    title,
    description,
    authors: [{ name: profile.name }],
    creator: profile.name,
    publisher: profile.name,
    // Section routes scroll to anchors in the same complete portfolio document.
    alternates: { canonical: project ? siteUrl(path) : siteUrl() },
    robots: "index, follow, max-image-preview:large",
    icons: {
      icon: [
        { url: "/favicon.svg", type: "image/svg+xml", sizes: "any" },
        { url: "/favicon.ico", sizes: "16x16 32x32 48x48" },
        { url: "/favicon-48x48.png", type: "image/png", sizes: "48x48" },
        { url: "/favicon-96x96.png", type: "image/png", sizes: "96x96" },
        { url: "/favicon-192x192.png", type: "image/png", sizes: "192x192" },
      ],
      apple: [{ url: "/apple-touch-icon.png", type: "image/png", sizes: "180x180" }],
    },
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
