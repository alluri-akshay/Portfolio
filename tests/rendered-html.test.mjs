import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const origin = new URL(process.env.PORTFOLIO_SITE_URL || "https://alluri-akshay.vercel.app").origin;
const devBaseUrl = process.env.PORTFOLIO_TEST_URL;
const worker = devBaseUrl ? undefined : (await import("../dist/server/index.js")).default;

async function render(path = "/", headers = {}) {
  if (devBaseUrl) {
    return fetch(new URL(path, devBaseUrl), { headers: { accept: "text/html", ...headers } });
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
  assert.match(html, /<title>Alluri Akshay \| Software Developer<\/title>/);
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
  assert.match(html, /aria-label="An ivory AA robot/);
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
  const pages = ["/", "/projects", "/about", "/contact", "/experience", "/projects/career-nexus", "/projects/auto-auth", "/projects/burger-hut"];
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
    const project = path.startsWith("/projects/");
    const image = project ? path === "/projects/auto-auth" ? path + "-landing-concept.png" : path + ".jpg" : "/alluri-akshay.png";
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
    assert.equal(person.url, origin + "/");
    const page = graph.find(item => item["@type"] === (project ? "Article" : "ProfilePage"));
    assert.equal((project ? page.author : page.mainEntity)["@id"], person["@id"]);
    assert.equal(page.url, origin + (project ? path : "/"));
    if (!project) assert.ok(graph.some(item => item["@type"] === "WebSite" && item.name === person.name));
  }
  assert.equal(titles.size, pages.length);
  assert.equal(descriptions.size, pages.length);
});

test("unknown routes return a not-found response", async () => {
  assert.equal((await render("/missing-portfolio-page")).status, 404);
});

test("named section routes load directly with headings, metadata, and clean navigation", async () => {
  const routes = [["/projects", "Projects"], ["/experience", "Experience"], ["/about", "About &amp; skills"], ["/contact", "Reach me by email or LinkedIn."]];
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

test("each project links to a directly accessible page with its own metadata", async () => {
  const homeHtml = await (await render()).text();
  const projectPages = [
    ["career-nexus", "Career Nexus"],
    ["auto-auth", "Auto Auth"],
    ["burger-hut", "Burger Hut"],
  ];
  for (const [slug, title] of projectPages) {
    assert.ok(homeHtml.includes(`href="/projects/${slug}"`));
    const response = await render(`/projects/${slug}`);
    assert.equal(response.status, 200, `Could not open ${slug}`);
    const html = await response.text();
    assert.ok(html.includes(`<title>${title} - `) && html.includes(" | Alluri Akshay</title>"));
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1);
    assert.ok(html.includes("My work"));
    assert.ok(html.includes('href="/projects"'));
    assert.ok(html.includes("Next project"));
    assert.match(html, /property="og:image"/);
    assert.doesNotMatch(html, /href="(?:undefined|null|#)"/);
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

test("project section links resolve and canonical URLs match the requested page", async () => {
  for (const slug of ["career-nexus", "auto-auth", "burger-hut"]) {
    const html = await (await render(`/projects/${slug}`, { "x-forwarded-host": "portfolio.example.com", "x-forwarded-proto": "https" })).text();
    const targets = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]));
    for (const [, target] of html.matchAll(/\bhref="#([^"]+)"/g)) {
      assert.ok(targets.has(target), `Broken project anchor: ${slug}#${target}`);
    }
    assert.ok(html.includes(`href="${origin}/projects/${slug}"`));
    assert.ok(html.includes('rel="canonical"'));
  }
});

test("robots and sitemap include the public home and project URLs", async () => {
  const headers = { "x-forwarded-host": "portfolio.example.com", "x-forwarded-proto": "https" };
  const sitemap = await render("/sitemap.xml", headers);
  assert.equal(sitemap.status, 200);
  assert.match(sitemap.headers.get("content-type") ?? "", /application\/xml/);
  const xml = await sitemap.text();
  assert.equal((xml.match(/<url>/g) ?? []).length, 4);
  for (const path of ["/", "/projects/career-nexus", "/projects/auto-auth", "/projects/burger-hut"]) {
    assert.ok(xml.includes(`<loc>${origin}${path}</loc>`));
  }
  const robots = await render("/robots.txt", headers);
  assert.equal(robots.status, 200);
  assert.equal(await robots.text(), `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
});

test("theme initializes in the head and offers an accessible preference on every route", async () => {
  for (const path of ["/", "/projects/career-nexus", "/projects/auto-auth", "/projects/burger-hut", "/missing-portfolio-page"]) {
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
