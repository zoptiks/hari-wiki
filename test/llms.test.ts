import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

const root = join(import.meta.dirname, "..");
const pub = (...parts: string[]) => join(root, "public", ...parts);

test("robots.txt points to sitemap and llms.txt", () => {
  const robots = readFileSync(pub("robots.txt"), "utf8");
  assert.match(robots, /^User-agent: \*/m);
  assert.match(robots, /^Allow: \//m);
  assert.match(robots, /^Sitemap: https:\/\/hari\.wiki\/sitemap-index\.xml/m);
});

test("vocabularies.json is served directly at /vocabularies.json", () => {
  const manifest = JSON.parse(readFileSync(pub("vocabularies.json"), "utf8")) as {
    specVersion: string;
    vocabularies: { name: string; kinds: string[] }[];
  };
  assert.equal(manifest.vocabularies.length, 20);
  const totalKinds = manifest.vocabularies.reduce(
    (sum, v) => sum + v.kinds.length,
    0,
  );
  assert.equal(totalKinds, 165);
  for (const vocab of manifest.vocabularies) {
    for (const kind of vocab.kinds) {
      assert.ok(
        existsSync(pub("reference", vocab.name, `${kind}.md`)),
        `missing raw markdown mirror for ${vocab.name}/${kind}`,
      );
    }
  }
});

test("llms.txt links all resolve to published files", () => {
  const llms = readFileSync(pub("llms.txt"), "utf8");
  assert.match(llms, /^# \.hari/m);
  assert.match(llms, /https:\/\/hari\.wiki\/llms-full\.txt/);

  const urls = [...llms.matchAll(/\]\((https:\/\/hari\.wiki\/[^)\s]+)\)/g)].map(
    ([, url]) => url!,
  );
  assert.ok(urls.length >= 40, `expected at least 40 links in llms.txt, got ${urls.length}`);
  for (const url of urls) {
    const pathname = new URL(url).pathname;
    assert.ok(
      existsSync(pub(pathname.slice(1))),
      `llms.txt links to missing file: ${pathname}`,
    );
  }
});

test("llms-full.txt and raw guide mirrors contain clean Markdown without MDX artifacts", () => {
  const full = readFileSync(pub("llms-full.txt"), "utf8");
  assert.ok(full.length > 200_000, "llms-full.txt should include full docs and reference");
  assert.match(full, /# What \.hari is for/);
  assert.match(full, /make\.mjs/);
  assert.match(full, /check\.py/);
  assert.match(full, /check\.mjs/);
  assert.doesNotMatch(full, /^import\s+\{.*\}\s+from\s+["']@astrojs\/starlight/m);
  assert.doesNotMatch(full, /<(Code|Tabs|TabItem|Steps)\b/);
  assert.doesNotMatch(full, /^:::(note|tip|caution|danger)/m);

  const guideFiles = readdirSync(pub("guides")).filter((f) => f.endsWith(".md"));
  assert.equal(guideFiles.length, 12);
  for (const file of guideFiles) {
    const md = readFileSync(pub("guides", file), "utf8");
    assert.doesNotMatch(md, /<(Code|Tabs|TabItem|Steps)\b/, `MDX tag leaked in guides/${file}`);
    assert.doesNotMatch(md, /^:::(note|tip|caution|danger)/m, `admonition leaked in guides/${file}`);
  }
});
