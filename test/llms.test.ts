import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

const root = join(import.meta.dirname, "..");
const pub = (...parts: string[]) => join(root, "public", ...parts);
const out = (...parts: string[]) => join(root, "out", ...parts);
const content = (...parts: string[]) => join(root, "content", ...parts);
const hasOut = existsSync(out("index.html"));

test("vocabularies.json and all 165 content/reference/*.md pages are generated", () => {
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
        existsSync(content("reference", vocab.name, `${kind}.md`)),
        `missing content/reference/${vocab.name}/${kind}.md`,
      );
    }
  }
});

test("bundled browser apps and generated Blood fragments exist", () => {
  for (const bundle of ["hero.js", "open.js", "create.js", "hari.css"]) {
    assert.ok(existsSync(pub("assets", bundle)), `missing public/assets/${bundle}`);
  }
  const fragments = readFileSync(join(root, "site/fragments.blood"), "utf8");
  assert.match(fragments, /pub const HOME_HTML/);
  assert.match(fragments, /pub const OPEN_HTML/);
  assert.match(fragments, /pub const CREATE_HTML/);
  assert.match(fragments, /pub const MARK_SVG/);

  const guideFiles = readdirSync(content("guides")).filter((f) => f.endsWith(".md"));
  assert.equal(guideFiles.length, 12);
});

test("Bloody build output includes llms.txt, llms-full.txt, robots.txt, and .md mirrors", { skip: !hasOut && "out/ not built locally (built by Blood in CI)" }, () => {
  assert.ok(existsSync(out("llms.txt")), "missing out/llms.txt");
  assert.ok(existsSync(out("llms-full.txt")), "missing out/llms-full.txt");
  assert.ok(existsSync(out("robots.txt")), "missing out/robots.txt");
  assert.ok(existsSync(out("vocabularies.json")), "missing out/vocabularies.json");
  assert.ok(existsSync(out("spec.md")), "missing out/spec.md");
  assert.ok(existsSync(out("guides/use-cases.md")), "missing out/guides/use-cases.md");
  assert.ok(existsSync(out("reference/animal/genetic.md")), "missing out/reference/animal/genetic.md");
  assert.ok(existsSync(out("open/index.html")), "missing out/open/index.html");
  assert.ok(existsSync(out("create/index.html")), "missing out/create/index.html");
});
