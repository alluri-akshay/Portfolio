import type { Metadata } from "next";
import { profile, type Project } from "../content/portfolio";
import { siteUrl } from "./site-origin";

export function pageMetadata(title: string, description: string, path = "/", project?: Project): Metadata {
  const preview = project?.images?.[0];
  const image = preview ? {
    url: siteUrl(preview.src),
    type: preview.src.endsWith(".png") ? "image/png" : "image/jpeg",
    width: preview.width,
    height: preview.height,
    alt: preview.alt,
  } : {
    url: siteUrl("/alluri-akshay.png"),
    type: "image/png",
    width: 1200,
    height: 630,
    alt: "Alluri Akshay, software developer working with React, JavaScript and browser automation",
  };

  return {
    title,
    description,
    authors: [{ name: profile.name }],
    // Section routes scroll to anchors in the same complete portfolio document.
    alternates: { canonical: project ? siteUrl(path) : siteUrl() },
    robots: "index, follow, max-image-preview:large",
    icons: { icon: { url: "/favicon.svg?v=aa-2", type: "image/svg+xml", sizes: "any" } },
    openGraph: {
      title,
      description,
      type: project ? "article" : "website",
      siteName: profile.name,
      url: siteUrl(path),
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
