import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

/* Fails when a page in out/ links to a page, file or heading that isn't there. */
const outDir = join(import.meta.dirname, "../out");
const idsOf = (file: string) =>
  new Set([...readFileSync(file, "utf8").matchAll(/\sid="([^"]+)"/g)].map(([, id]) => id));
const broken = new Set<string>();
const pages = readdirSync(outDir, { recursive: true, encoding: "utf8" }).filter(
  (path) => path.endsWith(".html"),
);
for (const page of pages) {
  const html = readFileSync(join(outDir, page), "utf8");
  const refs = [
    ...html.matchAll(/<a\s[^>]*?href="([^"]+)"/g),
    ...html.matchAll(/<link\s[^>]*?rel="alternate"[^>]*?href="([^"]+)"/g),
  ];
  for (const [, href = ""] of refs) {
    const url = new URL(href, `https://hari.wiki/${page.replace(/index\.html$/, "")}`);
    if (url.host !== "hari.wiki") continue;
    let file = join(outDir, decodeURIComponent(url.pathname));
    if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
    const isThere =
      existsSync(file) &&
      (!url.hash || !file.endsWith(".html") || idsOf(file).has(decodeURIComponent(url.hash.slice(1))));
    if (!isThere) broken.add(`${page} -> ${href}`);
  }
}
if (broken.size > 0) {
  console.error([...broken].join("\n"));
  process.exit(1);
}
console.log(`Links fine on ${pages.length} pages`);
