import starlight from "@astrojs/starlight";
import { defineConfig } from "astro/config";
import { existsSync, readFileSync } from "node:fs";

const path = new URL("./src/generated/reference.json", import.meta.url);
if (!existsSync(path)) throw new Error("Run `pnpm sync` first");
/** @type {{ label: string; items: { slug: string; label: string }[] }[]} */
const reference = JSON.parse(readFileSync(path, "utf8"));

export default defineConfig({
  site: "https://hari.wiki",
  integrations: [
    starlight({
      title: ".hari",
      description:
        "An open file format for verifiable, signed history across 20 domains—animals, property, legal cases, machinery, valuables, education, health, AI, and more.",
      favicon: "/favicon.svg",
      logo: { src: "./src/assets/mark.svg", alt: "" },
      social: [
        {
          icon: "github",
          label: "The specification on GitHub",
          href: "https://github.com/zoptiks/hari",
        },
      ],
      editLink: { baseUrl: "https://github.com/zoptiks/hari-wiki/edit/main/" },
      customCss: [
        "@fontsource/inter/400.css",
        "@fontsource/inter/500.css",
        "@fontsource/inter/600.css",
        "@fontsource/inter/700.css",
        "@fontsource/spline-sans-mono/400.css",
        "./src/styles/site.css",
      ],
      components: {
        Head: "./src/components/Head.astro",
        Header: "./src/components/Header.astro",
        PageFrame: "./src/components/PageFrame.astro",
        TwoColumnContent: "./src/components/TwoColumnContent.astro",
        Pagination: "./src/components/Pagination.astro",
        Hero: "./src/components/Hero.astro",
        Footer: "./src/components/Footer.astro",
      },
      head: [
        {
          // The page that opens files can't send them anywhere else.
          tag: "meta",
          attrs: {
            "http-equiv": "Content-Security-Policy",
            content: "connect-src 'self'; form-action 'none'; object-src 'none'; base-uri 'self'",
          },
        },
        { tag: "meta", attrs: { property: "og:image", content: "https://hari.wiki/card.png" } },
      ],
      sidebar: [
        {
          label: "Start here",
          items: [
            "guides/start",
            "guides/use-cases",
            "guides/architecture",
            "guides/vocabularies",
          ],
        },
        {
          label: "Trust & privacy",
          items: [
            "guides/trust",
            "guides/keys-and-lifecycle",
            "guides/privacy",
            "guides/share",
          ],
        },
        {
          label: "Build & integrate",
          items: [
            "guides/make",
            "guides/read",
            "guides/import",
            "guides/tooling",
          ],
        },
        {
          label: "Try it",
          items: [
            { label: "Open a file", link: "/open/" },
            { label: "Create a file", link: "/create/" },
            "examples",
          ],
        },
        { label: "The format", items: ["spec", "glossary", "governance"] },
        {
          label: "Kinds of fact",
          items: [
            { slug: "reference", label: "All of them" },
            { slug: "reference/shared", label: "Shared fields" },
            ...reference.map(({ label, items }) => ({
              label,
              collapsed: true,
              items,
            })),
          ],
        },
      ],
    }),
  ],
});
