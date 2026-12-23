import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { spawnSync } from "node:child_process";

const root = path.resolve(fileURLToPath(new URL("..", import.meta.url)));
const stage = path.join(root, ".static-export");
const output = path.join(root, "out");
function cleanGenerated(target, name) {
  // Resolve and check every recursive cleanup before touching the filesystem.
  if (path.dirname(path.resolve(target)) !== root || path.basename(target) !== name) throw new Error("Unsafe export path");
  rmSync(target, { recursive: true, force: true });
}
cleanGenerated(stage, ".static-export");
mkdirSync(stage);
cpSync(path.join(root, "app"), path.join(stage, "app"), { recursive: true, filter: source => {
  const relative = path.relative(path.join(root, "app"), source).split(path.sep);
  return relative[0] !== "chatgpt-auth.ts" && !(relative[0] === "projects" && relative[1] === "[slug]");
} });
cpSync(path.join(root, "public"), path.join(stage, "public"), { recursive: true });
for (const name of ["package.json", "package-lock.json", "tsconfig.json"]) cpSync(path.join(root, name), path.join(stage, name));
writeFileSync(path.join(stage, "next.config.mjs"), 'export default { output: "export", trailingSlash: true, images: { unoptimized: true } };\n');
const require = createRequire(import.meta.url);
const result = spawnSync(process.execPath, [require.resolve("next/dist/bin/next"), "build", stage, "--webpack"], {
  cwd: root, stdio: "inherit", env: { ...process.env, PORTFOLIO_STATIC_EXPORT: "1", NEXT_TELEMETRY_DISABLED: "1" },
});
if (result.error) throw result.error;
if (result.status !== 0) process.exit(result.status || 1);
const built = path.join(stage, "out");
for (const name of ["robots.txt", "sitemap.xml", "alluri-akshay-sapphire.jpg", "index.html", "projects/index.html", "experience/index.html", "about/index.html", "contact/index.html", "Alluri_Sri_Akshay_Satya_Srinivas_Resume.pdf"]) {
  if (!existsSync(path.join(built, name))) throw new Error(`Missing export: ${name}`);
}
cleanGenerated(output, "out");
cpSync(built, output, { recursive: true });
// Static hosts cannot issue the server redirect, so keep a minimal fallback for old bookmarks.
for (const slug of ["career-nexus", "auto-auth", "burger-hut"]) {
  const directory = path.join(output, "projects", slug);
  const destination = `/#work-${slug}`;
  mkdirSync(directory, { recursive: true });
  writeFileSync(path.join(directory, "index.html"), `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=${destination}"><title>Projects | Alluri Akshay</title></head><body><a href="${destination}">View project on the portfolio</a></body></html>`);
}
console.log("Static portfolio exported to", output);
