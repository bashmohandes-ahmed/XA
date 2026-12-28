// Static validation: every referenced local asset exists, every id app.js
// looks up exists in index.html, and the broken /api dependency is gone.
import { readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => readFileSync(join(root, p), "utf8");
const problems = [];

for (const file of ["index.html", "404.html", "README.md", "LICENSE", "manifest.webmanifest",
  "assets/css/styles.css", "assets/js/app.js", "assets/js/quotes.js", "assets/favicon.svg", ".nojekyll", ".github/workflows/ci.yml"]) {
  if (!existsSync(join(root, file))) problems.push(`missing file: ${file}`);
}

const html = read("index.html");
const app = read("assets/js/app.js");
const quotes = read("assets/js/quotes.js");

for (const ref of [...html.matchAll(/(?:href|src)="([^"#]+)"/g)].map((m) => m[1])) {
  if (/^https?:/.test(ref)) continue;
  if (!existsSync(join(root, ref))) problems.push(`index.html references missing asset: ${ref}`);
}
for (const id of [...app.matchAll(/\$\("([\w-]+)"\)/g)].map((m) => m[1])) {
  if (!html.includes(`id="${id}"`)) problems.push(`app.js looks up #${id} but index.html has no such id`);
}
if (html.includes("/api/") || app.includes("/api/")) problems.push("broken /api dependency is back — site must stay fully static");
if (!html.includes('lang="ar"') || !html.includes('dir="rtl"')) problems.push("index.html must start Arabic RTL");
JSON.parse(read("manifest.webmanifest"));
JSON.parse(read("package.json"));
if (!quotes.includes("export const QUOTES")) problems.push("quotes.js must export QUOTES");
// Palette rule: warm sand / charcoal-brown surfaces, never blue or white backgrounds.
const css = read("assets/css/styles.css");
if (/background[^;{}]*(#fff\b|#ffffff\b|\bwhite\b|\bblue\b|rgba\(255,255,255)/i.test(css) ||
    /--(?:bg|surface|card):\s*(?:#fff\b|#ffffff\b|rgba\(255,255,255)/i.test(css))
  problems.push("blue/white background found in styles.css");

if (problems.length) {
  console.error("✗ validation failed:\n- " + problems.join("\n- "));
  process.exit(1);
}
console.log("✓ validation passed: files, asset refs, DOM ids, manifest, no /api dependency");
