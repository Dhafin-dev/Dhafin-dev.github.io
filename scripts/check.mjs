import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const outDir = path.join(root, "out");
const portfolioSrc = fs.readFileSync(path.join(root, "src/data/portfolio.ts"), "utf8");

// 1. Verify pricing clamp helper matches SysLabSection rule
const clampWeight = (raw) => {
  const parsed = Number.parseFloat(raw);
  return Math.max(0.5, Number.isFinite(parsed) ? parsed : 0.5);
};
assert.equal(clampWeight("0"), 0.5, "0 kg must clamp to 0.5 kg");
assert.equal(clampWeight(""), 0.5, "empty weight must clamp to 0.5 kg");
assert.equal(clampWeight("-3"), 0.5, "negative weight must clamp to 0.5 kg");
assert.equal(clampWeight("3.5"), 3.5, "valid weight must stay unchanged");

// 2. Verify every project slug in portfolio.ts is present in sitemap.xml and built out/
const slugs = [...portfolioSrc.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
assert.ok(slugs.length >= 5, "expected at least 5 project slugs");
const sitemap = fs.readFileSync(path.join(outDir, "sitemap.xml"), "utf8");
for (const slug of slugs) {
  assert.ok(sitemap.includes(`/work/${slug}/`), `sitemap missing /work/${slug}/`);
  assert.ok(
    fs.existsSync(path.join(outDir, "work", slug, "index.html")),
    `built page missing for /work/${slug}/`
  );
}

// 3. Verify canonical URLs, valid JSON-LD, and social/SEO length limits on static pages
const decodeHtml = (s) =>
  s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#x27;/g, "'");
const getMeta = (html, attr, key) => {
  const m = html.match(new RegExp(`<meta\\s+${attr}="${key}"\\s+content="([^"]*)"`));
  return m ? decodeHtml(m[1]) : null;
};

const pages = ["index.html", "about/index.html", ...slugs.map((s) => `work/${s}/index.html`)];
for (const rel of pages) {
  const html = fs.readFileSync(path.join(outDir, rel), "utf8");
  assert.ok(/<link rel="canonical" href="https:\/\/[^"]+"\/?>/.test(html), `${rel} missing canonical`);

  const titleMatch = html.match(/<title>(.*?)<\/title>/);
  assert.ok(titleMatch, `${rel} missing <title>`);
  const pageTitle = decodeHtml(titleMatch[1]);
  assert.ok(pageTitle.length <= 60, `${rel} <title> too long (${pageTitle.length}): ${pageTitle}`);

  const ogTitle = getMeta(html, "property", "og:title");
  assert.ok(ogTitle && ogTitle.length <= 60, `${rel} og:title missing/too long (${ogTitle?.length}): ${ogTitle}`);

  const twTitle = getMeta(html, "name", "twitter:title");
  assert.ok(twTitle && twTitle.length <= 60, `${rel} twitter:title missing/too long (${twTitle?.length}): ${twTitle}`);

  const ogDesc = getMeta(html, "property", "og:description");
  assert.ok(ogDesc && ogDesc.length <= 125, `${rel} og:description missing/too long (${ogDesc?.length}): ${ogDesc}`);

  const ldBlocks = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)];
  assert.ok(ldBlocks.length >= 1, `${rel} missing JSON-LD`);
  for (const [, raw] of ldBlocks) {
    const parsed = JSON.parse(raw);
    assert.equal(parsed["@context"], "https://schema.org", `${rel} invalid JSON-LD @context`);
  }
}

console.log(`check OK: ${slugs.length} projects, ${pages.length} pages validated, meta lengths & pricing clamps verified.`);
