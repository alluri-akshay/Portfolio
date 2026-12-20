// The portfolio linked from the published resume. Never trust an incoming Host for SEO.
const origin = new URL(process.env.PORTFOLIO_SITE_URL || "https://alluri-akshay.vercel.app").origin;

export function siteUrl(path = "/") {
  const slash = process.env.PORTFOLIO_STATIC_EXPORT === "1" && path !== "/" && !path.includes(".");
  return origin + path + (slash ? "/" : "");
}
