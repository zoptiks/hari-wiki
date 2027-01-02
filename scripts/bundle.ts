import { build } from "esbuild";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

const root = join(import.meta.dirname, "..");
const outDir = join(root, "public/assets");
mkdirSync(outDir, { recursive: true });

await build({
  entryPoints: {
    hero: join(root, "src/apps/hero.ts"),
    open: join(root, "src/apps/open.ts"),
    create: join(root, "src/apps/create.ts"),
  },
  outdir: outDir,
  bundle: true,
  format: "iife",
  platform: "browser",
  target: ["es2022"],
  minify: true,
  sourcemap: false,
});

console.log("Bundled browser apps -> public/assets/{hero,open,create}.js");
