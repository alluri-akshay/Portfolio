import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const origin = new URL(process.env.PORTFOLIO_SITE_URL || "https://alluri-akshay.vercel.app").origin;
const devBaseUrl = process.env.PORTFOLIO_TEST_URL;
const worker = devBaseUrl ? undefined : (await import("../dist/server/index.js")).default;

async function render(path = "/", headers = {}) {
  if (devBaseUrl) {
    return fetch(new URL(path, devBaseUrl), { headers: { accept: "text/html", ...headers }, redirect: "manual" });
  }
  return worker.fetch(
    new Request(`http://localhost${path}`, {
      headers: { accept: "text/html", ...headers },
    }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the portfolio and its hiring information", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  const html = await response.text();
  assert.match(html, /<html[^>]*lang="en"/);
  assert.match(html, /<title>Alluri Akshay \| Software Developer Portfolio<\/title>/);
  assert.equal((html.match(/<h1\b/g) ?? []).length, 1);
  for (const content of ["Alluri Akshay", "Career Nexus", "Auto Auth", "Burger Hut", "SuperCommands", "Pragati Engineering College"]) {
    assert.ok(html.includes(content), `Missing portfolio content: ${content}`);
  }
  assert.doesNotMatch(html, /Your site is taking shape|Building your site|react-loading-skeleton/);
});

test("internal section links lead to rendered sections", async () => {
  const html = await (await render()).text();
  const targets = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]));
  const links = [...html.matchAll(/\bhref="#([^"]+)"/g)].map((match) => match[1]);
  assert.ok(links.length > 0);
  for (const target of links) {
    assert.ok(targets.has(target), `Broken section link: #${target}`);
  }
});

test("hero introduces the developer with a usable scene before hydration", async () => {
  const html = await (await render()).text();
  assert.match(html, /Alluri Akshay/);
  assert.match(html, /Software developer/);
  assert.match(html, /aria-label="A silver AA robot with sapphire-blue eyes/);
  assert.match(html, /View projects/);
  assert.match(html, /Say hello/);
  assert.doesNotMatch(html, /class="(?:motionToggle|cursorFeedback)"/);
  assert.doesNotMatch(html, /<canvas\b/);
  assert.doesNotMatch(html, /<link[^>]*rel="modulepreload"[^>]*hero-3d-scene/);
});

test("provides a real resume file and direct contact links", async () => {
  const html = await (await render()).text();
  assert.match(html, /<a[^>]*href="\/Alluri_Sri_Akshay_Satya_Srinivas_Resume\.pdf"[^>]*download/);
  const resume = await readFile(new URL("../public/Alluri_Sri_Akshay_Satya_Srinivas_Resume.pdf", import.meta.url));
  assert.equal(resume.subarray(0, 5).toString(), "%PDF-");
  assert.match(html, /href="mailto:alluriakshay878@gmail\.com"/);
  assert.doesNotMatch(html, /href="tel:/);
});

test("external links opened in a new tab include noreferrer", async () => {
  const html = await (await render()).text();
  const externalLinks = [...html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)];
  assert.ok(externalLinks.length >= 3);
  for (const [link] of externalLinks) {
    assert.match(link, /rel="[^"]*\bnoreferrer\b/);
  }
});

test("social previews and structured data identify the developer on every page", async () => {
  const titles = new Set();
  const descriptions = new Set();
  const pages = ["/", "/projects", "/about", "/contact", "/experience"];
  for (const path of pages) {
    const html = await (await render(path, { "x-forwarded-host": "portfolio.example.com" })).text();
    const head = html.split("</head>")[0];
    assert.equal((head.match(/<title>/g) ?? []).length, 1);
    assert.equal((head.match(/rel="canonical"/g) ?? []).length, 1);
    const title = head.match(/<title>(.*?)<\/title>/)[1];
    const tags = Object.fromEntries([...head.matchAll(/<meta (?:name|property)="([^"]+)" content="([^"]*)"/g)].map(m => [m[1], m[2]]));
    titles.add(title);
    descriptions.add(tags.description);
    assert.ok(title.includes("Alluri Akshay") && tags.description.includes("Alluri Akshay"), path);
    assert.equal(tags["og:url"], origin + path);
    assert.equal(tags["og:site_name"], "Alluri Akshay");
    assert.equal(tags["twitter:card"], "summary_large_image");
    assert.match(tags.robots, /^index, follow/);
    assert.ok(tags["google-site-verification"], `Missing Google verification tag on ${path}`);
    const image = "/alluri-akshay-sapphire.jpg";
    assert.equal(tags["og:image:width"], "1200");
    assert.equal(tags["og:image:height"], "630");
    assert.equal(tags["og:image:type"], "image/jpeg");
    assert.equal(tags["og:locale"], "en_IN");
    for (const prefix of ["og:", "twitter:"]) {
      assert.equal(tags[prefix + "title"], title);
      assert.equal(tags[prefix + "description"], tags.description);
      assert.equal(tags[prefix + "image"], origin + image);
      assert.ok(tags[prefix + "image:alt"]);
    }
    const schema = JSON.parse(html.split('<script type="application/ld+json">')[1].split("</script>")[0]);
    const graph = schema["@graph"];
    const person = graph.find(item => item["@type"] === "Person");
    assert.equal(person.name, "Alluri Akshay");
    assert.deepEqual(person.alternateName, [
      "Alluri Sri Akshay Satya Srinivas",
      "Sri Akshay Satya Srinivas Alluri",
      "Akshay Alluri",
    ]);
    assert.equal(person.url, origin + "/");
    assert.equal(person.image, origin + "/alluri-akshay-sapphire.jpg");
    assert.equal(person.alumniOf?.name, "Pragati Engineering College");
    assert.equal(person.hasCredential?.length, 4);
    assert.ok(person.knowsAbout.includes("React.js") && person.knowsAbout.includes("Browser automation"));
    assert.deepEqual(person.sameAs, [
      "https://github.com/alluri-akshay",
      "https://www.linkedin.com/in/sri-akshay-satya-srinivas-alluri",
      "https://leetcode.com/u/alluriakshay/",
      "https://www.hackerrank.com/profile/alluriakshay878",
    ]);
    assert.match(head, /rel="icon" href="\/favicon\.ico"/);
    assert.match(head, /rel="icon" href="\/favicon-48x48\.png"/);
    assert.match(head.match(/<link rel="icon"[^>]+>/)?.[0] ?? "", /href="\/favicon-96x96\.png"[^>]*sizes="96x96"[^>]*type="image\/png"/);
    assert.match(head, /rel="apple-touch-icon" href="\/apple-touch-icon\.png"/);
    const page = graph.find(item => item["@type"] === "ProfilePage");
    assert.equal(page.mainEntity["@id"], person["@id"]);
    assert.equal(page.url, origin + "/");
    assert.equal(page.name, "Alluri Akshay | Software Developer Portfolio");
    assert.equal(page.inLanguage, "en-IN");
    assert.match(page.dateModified, /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:Z|[+-]\d{2}:\d{2})$/);
    assert.ok(Number.isFinite(Date.parse(page.dateModified)));
    const websites = graph.filter(item => item["@type"] === "WebSite");
    assert.equal(websites.length, 1);
    assert.equal(websites[0].name, person.name);
    assert.equal(websites[0].url, origin + "/");
    assert.equal(websites[0].inLanguage, "en-IN");
    assert.deepEqual(websites[0].alternateName, ["Alluri Akshay Portfolio", new URL(origin).hostname]);
  }
  assert.equal(titles.size, pages.length);
  assert.equal(descriptions.size, pages.length);
  const cover = await readFile(new URL("../public/alluri-akshay-sapphire.jpg", import.meta.url));
  assert.deepEqual([...cover.subarray(0, 3)], [255, 216, 255]);
});

test("unknown routes return a not-found response", async () => {
  assert.equal((await render("/missing-portfolio-page")).status, 404);
});

test("named section routes load directly with headings, metadata, and clean navigation", async () => {
  const routes = [["/projects", "Projects"], ["/experience", "Experience"], ["/about", "About &amp; skills"], ["/contact", "Open to new opportunities and collaborations."]];
  const home = await (await render()).text();
  for (const [path, heading] of routes) {
    assert.ok(home.includes(`href="${path}"`));
    const response = await render(path, { "x-forwarded-host": "portfolio.example.com", "x-forwarded-proto": "https" });
    assert.equal(response.status, 200, path);
    const html = await response.text();
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1, path);
    assert.ok(html.includes(heading), path);
    for (const section of ["top", "work", "experience", "about", "education", "contact"]) {
      assert.ok(html.includes(`id="${section}"`), `Missing surrounding section ${section} at ${path}`);
    }
    assert.ok(html.includes(`rel="canonical" href="${origin}/"`), `Missing canonical: ${path}`);
    assert.doesNotMatch(html, /href="\/?#(?:work|experience|about|contact|top)"/);
  }
});

test("each project has a concise card with the available external links", async () => {
  const html = await (await render("/projects")).text();
  const projectCards = [
    ["career-nexus", "Career Nexus", "https://careernexusio.vercel.app/"],
    ["auto-auth", "Auto Auth", null],
    ["burger-hut", "Burger Hut", "https://burgerhut-gamma.vercel.app/"],
  ];
  for (const [slug, title, demo] of projectCards) {
    const start = html.indexOf(`id="work-${slug}"`);
    assert.ok(start >= 0, slug);
    const card = html.slice(start, html.indexOf("</article>", start));
    assert.ok(card.includes(title));
    assert.ok(card.includes(`aria-label="${title} technology stack"`));
    assert.ok(card.includes("/projects/" + slug));
    assert.ok(card.includes("github.com/"));
    if (demo) assert.ok(card.includes(demo));
    else assert.doesNotMatch(card, /Live demo/);
    assert.doesNotMatch(card, /My role|View project|View project details/);
    assert.ok(!card.includes(`href="/projects/${slug}"`));
  }
});

test("unknown project slugs return 404 with recovery navigation", async () => {
  const response = await render("/projects/not-a-project");
  assert.equal(response.status, 404);
  const html = await response.text();
  assert.ok(html.includes("Page not found."));
  assert.match(html, /<meta [^>]*content="noindex"/);
  assert.doesNotMatch(html, /rel="canonical"/);
  assert.ok(html.includes('href="/projects"'));
});

test("old case study URLs permanently redirect to their project cards", async () => {
  for (const slug of ["career-nexus", "auto-auth", "burger-hut"]) {
    const response = await render(`/projects/${slug}`);
    assert.equal(response.status, 308);
    assert.equal(new URL(response.headers.get("location"), origin).pathname, "/");
    assert.equal(new URL(response.headers.get("location"), origin).hash, `#work-${slug}`);
  }
});

test("robots and sitemap include the public canonical homepage", async () => {
  const headers = { "x-forwarded-host": "portfolio.example.com", "x-forwarded-proto": "https" };
  const sitemap = await render("/sitemap.xml", headers);
  assert.equal(sitemap.status, 200);
  assert.match(sitemap.headers.get("content-type") ?? "", /application\/xml/);
  const xml = await sitemap.text();
  assert.equal((xml.match(/<url>/g) ?? []).length, 1);
  assert.ok(xml.includes(`<loc>${origin}/</loc>`));
  assert.match(xml, /<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/);
  const robots = await render("/robots.txt", headers);
  assert.equal(robots.status, 200);
  assert.equal(await robots.text(), `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
});

test("theme initializes in the head and offers an accessible preference on every route", async () => {
  for (const path of ["/", "/projects", "/about", "/experience", "/contact", "/missing-portfolio-page"]) {
    const html = await (await render(path)).text();
    const initialization = html.match(/<script[^>]*id="portfolio-theme-init"[^>]*>([\s\S]*?)<\/script>/);
    assert.ok(initialization, "Missing theme initialization: " + path);
    assert.ok(html.indexOf(initialization[0]) < html.indexOf("</head>"), "Theme must initialize before body paint");
    assert.ok(initialization[1].includes("portfolio.theme"));
    assert.ok(html.includes("<legend") && html.includes("Color theme"), "Theme group requires a legend");
    const controls = [...html.matchAll(/<button\b[^>]*class="themeOption"[^>]*>/g)].map(match => match[0]);
    for (const choice of ["Light", "Dark"]) {
      const control = controls.find(button => button.includes('aria-label="' + choice + ' theme"'));
      assert.ok(control, "Missing theme choice: " + choice + " on " + path);
      assert.match(control, /aria-pressed="(true|false)"/);
    }
  }
});
