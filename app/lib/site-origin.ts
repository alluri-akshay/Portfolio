// Keep metadata and crawler URLs on the canonical origin regardless of the request host.
const origin = new URL(process.env.PORTFOLIO_SITE_URL || "https://alluriakshay.me").origin;

export function siteUrl(path = "/") {
  const slash = process.env.PORTFOLIO_STATIC_EXPORT === "1" && path !== "/" && !path.includes(".");
  return origin + path + (slash ? "/" : "");
}
