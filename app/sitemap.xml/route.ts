import { siteLastModified } from "../lib/metadata";
import { siteUrl } from "../lib/site-origin";

export const dynamic = "force-static";

export function GET() {
  const escape = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const entries = `<url><loc>${escape(siteUrl("/"))}</loc><lastmod>${siteLastModified.slice(0, 10)}</lastmod></url>`;
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries}</urlset>`, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
