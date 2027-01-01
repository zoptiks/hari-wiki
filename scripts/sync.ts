import { execFileSync } from "node:child_process";
import {
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";

/*
 * Copies the specification, schemas and example files from zoptiks/hari and
 * turns them into pages. That repository is the only place to change them.
 *
 * HARI_SPEC_DIR=../hari pnpm sync   uses a local copy instead of GitHub
 */

const root = join(import.meta.dirname, "..");
const REPO = "https://github.com/zoptiks/hari";
let spec = process.env.HARI_SPEC_DIR ?? "";
if (!spec) {
  spec = join(root, ".spec");
  rmSync(spec, { recursive: true, force: true });
  execFileSync("git", ["clone", "--quiet", "--depth", "1", REPO, spec]);
}

const docs = join(root, "src/content/docs");
const generated = join(root, "src/generated");
const reference = join(docs, "reference");
for (const path of [
  generated,
  reference,
  join(root, "public/schema"),
  join(root, "public/examples"),
]) {
  rmSync(path, { recursive: true, force: true });
}
mkdirSync(generated, { recursive: true });
mkdirSync(reference, { recursive: true });

const read = (path: string) => readFileSync(join(spec, path), "utf8");

// Example files and schemas, served as they are.
cpSync(join(spec, "schema"), join(root, "public/schema"), { recursive: true });
cpSync(join(spec, "test/vectors"), join(root, "public/examples"), {
  recursive: true,
});
rmSync(join(root, "public/examples/README.md"), { force: true });

const schemas: Record<string, object> = {};
for (const path of readdirSync(join(spec, "schema"), {
  recursive: true,
  encoding: "utf8",
})) {
  if (!path.endsWith(".json")) continue;
  const schema = JSON.parse(read(`schema/${path}`)) as { $id: string };
  schemas[schema.$id] = schema;
}
writeFileSync(join(generated, "schemas.json"), JSON.stringify(schemas));

const PAGES: Record<string, string> = {
  "README.md": "/",
  "SPEC.md": "/spec/",
  "GLOSSARY.md": "/glossary/",
  "GOVERNANCE.md": "/governance/",
  "REFERENCE.md": "/reference/",
  "test/vectors": "/examples/",
  "vocabularies.json": `${REPO}/blob/main/vocabularies.json`,
  scripts: `${REPO}/tree/main/scripts`,
  schema: `${REPO}/tree/main/schema`,
};
const SHAPES = ["party", "identifier", "attachment", "commitment", "signed"];

/** Where a link in the repository leads on this site. */
function target(href: string): string {
  if (/^https?:/.test(href)) return href;
  if (href.startsWith("#")) {
    return SHAPES.includes(href.slice(1)) ? `/reference/shared/${href}` : href;
  }
  const [path = "", hash] = href.split("#");
  const page =
    PAGES[path] ?? (path.startsWith("schema/") ? `/${path}` : undefined);
  if (!page || !(existsSync(join(spec, path)) || path === "README.md")) {
    throw new Error(`The specification links to ${href}, which has no page`);
  }
  return hash ? `${page}#${hash}` : page;
}
const relink = (text: string) =>
  text.replace(/\]\(([^)\s]+)\)/g, (_, href: string) => `](${target(href)})`);

const quote = (text: string) => JSON.stringify(text);
function page(
  path: string,
  title: string,
  description: string,
  source: string,
  body: string,
) {
  const file = join(docs, path);
  const front = [
    `title: ${quote(title)}`,
    `description: ${quote(description)}`,
    `editUrl: ${REPO}/edit/main/${source}`,
  ];
  writeFileSync(file, `---\n${front.join("\n")}\n---\n\n${body.trim()}\n`);
}

/** A document without its own title, which the page shows already. */
const bodyOf = (path: string) => relink(read(path).replace(/^# .*\n/, ""));

page(
  "spec.md",
  "Specification",
  "How a .hari file works, what each part means, and what it doesn't prove.",
  "SPEC.md",
  bodyOf("SPEC.md"),
);
page(
  "glossary.md",
  "Glossary",
  "Every term the .hari format uses, in plain words.",
  "GLOSSARY.md",
  bodyOf("GLOSSARY.md"),
);
page(
  "governance.md",
  "How it is run",
  "What a program must do to say it supports .hari, and how the format changes.",
  "GOVERNANCE.md",
  bodyOf("GOVERNANCE.md"),
);

// The reference: one page for each kind of fact.
const escape = (text: string) =>
  text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const inline = (text: string) =>
  escape(text)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(
      /\[([^\]]+)\]\(([^)]+)\)/g,
      (_, label: string, href: string) => `<a href="${target(href)}">${label}</a>`,
    );

/** A five-column table doesn't fit a phone, so each field becomes an entry. */
function fieldList(table: string): string {
  const rows = table.trim().split("\n").slice(2);
  const entries = rows.map((row) => {
    const cells = row
      .split(/(?<!\\)\|/)
      .slice(1, -1)
      .map((cell) => cell.trim().replaceAll(String.raw`\|`, "|"));
    const [name = "", type = "", required, allowed, about = ""] = cells;
    return [
      `<div><dt>${inline(name)}<span>${inline(type)}</span>${required === "yes" ? "<strong>Required</strong>" : ""}</dt>`,
      `<dd>${inline(about)}${allowed ? `<small>Allowed: ${inline(allowed)}</small>` : ""}</dd></div>`,
    ].join("");
  });
  return `<dl class="fields">${entries.join("\n")}</dl>`;
}
const withFields = (text: string) =>
  text.replace(/(?:^\|.*\n?)+/gm, (table) =>
    table.startsWith("| Field") ? `${fieldList(table)}\n` : table,
  );

interface Example {
  file: string;
  predicate: object;
}
const examples = new Map<string, Example>();
const names: Record<string, string> = {
  clover: "the cow",
  house: "the house",
  case: "the case",
  machine: "the CNC mill",
  ring: "the sapphire ring",
  learner: "the graduate",
  research: "the study",
  curriculum: "the curriculum",
  creative: "the photograph",
  supply: "the coffee lot",
  infrastructure: "the bridge",
  health: "the patient summary",
  ai: "the AI model",
  environment: "the forest project",
  media: "the news capture",
  logbook: "the pilot logbook",
  organization: "the cooperative",
  hardware: "the HSM",
  estate: "the estate",
};
for (const name of Object.keys(names)) {
  if (!existsSync(join(spec, `test/vectors/${name}.hari`))) continue;
  const { statements } = JSON.parse(read(`test/vectors/${name}.hari`)) as {
    statements: { statement: { predicateType: string; predicate: object } }[];
  };
  for (const { statement } of statements) {
    const kind = statement.predicateType.split("/hari/")[1]!.replace(/\/v.*/, "");
    if (!examples.has(kind)) {
      examples.set(kind, { file: name, predicate: statement.predicate });
    }
  }
}

const source = read("REFERENCE.md");
const sections = source.split(/^## /m).slice(1);
const VOCABULARIES: Record<string, string> = {
  core: "Core",
  animal: "Animals",
  property: "Property",
  case: "Legal cases",
  machinery: "Machinery",
  valuable: "Valuables",
  education: "Education",
  research: "Research",
  curriculum: "Curriculum",
  creative: "Creative works",
  supply: "Supply chain",
  infrastructure: "Infrastructure",
  health: "Health",
  ai: "AI models",
  environment: "Environment",
  media: "Media",
  logbook: "Logbooks",
  organization: "Organizations",
  hardware: "Hardware",
  estate: "Estates",
};
interface Kind {
  slug: string;
  name: string;
  about: string;
}
const groups: { label: string; about: string; kinds: Kind[] }[] = [];
const rest: string[] = [];
for (const section of sections) {
  const [heading = "", ...lines] = section.split("\n");
  const vocabulary = heading.replace(/\s*\*\(proposal\)\*\s*$/, "").replaceAll("`", "").trim();
  if (!VOCABULARIES[vocabulary]) {
    rest.push(`## ${section}`);
    continue;
  }
  const [intro = "", ...kinds] = lines.join("\n").split(/^### /m);
  const group = {
    label: VOCABULARIES[vocabulary],
    about: intro.trim(),
    kinds: [] as Kind[],
  };
  mkdirSync(join(reference, vocabulary), { recursive: true });
  for (const text of kinds) {
    const [title = "", , about = "", , links = "", ...body] = text.split("\n");
    const name = title.replaceAll("`", "");
    const example = examples.get(name);
    const schema = /\]\((schema\/[^)]+)\)/.exec(links)?.[1] ?? "";
    const address = /`(https:[^`]+)`/.exec(links)?.[1] ?? "";
    page(
      `reference/${name}.md`,
      name,
      about,
      "REFERENCE.md",
      [
        about,
        `Its address in a file is \`${address}\`. Check one against its [JSON Schema](/${schema}).`,
        "## Fields",
        withFields(relinkOutsideTables(body.join("\n"))),
        name === "core/genesis"
          ? ""
          : "It also takes the [shared fields](/reference/shared/#shared-fields), such as when it happened and any attachments.",
        example
          ? `## Example\n\nFrom [${names[example.file] ?? example.file} in the example files](/open/?file=${example.file}).\n\n\`\`\`json\n${JSON.stringify(example.predicate, null, 2)}\n\`\`\``
          : "",
      ].join("\n\n"),
    );
    group.kinds.push({ slug: `reference/${name}`, name, about });
  }
  groups.push(group);
}
/** Links inside tables are turned into HTML later, by `fieldList`. */
function relinkOutsideTables(text: string): string {
  return text
    .split("\n")
    .map((line) => (line.startsWith("| `") ? line : relink(line)))
    .join("\n");
}

page(
  "reference/shared.md",
  "Shared fields and shapes",
  "The fields every kind takes, the shapes they share, and the record itself.",
  "REFERENCE.md",
  withFields(relinkOutsideTables(rest.join("\n"))),
);
const count = groups.reduce((sum, { kinds }) => sum + kinds.length, 0);
const domainLabels = groups
  .filter(({ label }) => label !== "Core")
  .map(({ label }) => label.toLowerCase());
const domainList =
  domainLabels.length > 1
    ? `${domainLabels.slice(0, -1).join(", ")} or ${domainLabels.at(-1)}`
    : (domainLabels[0] ?? "");
page(
  "reference/index.md",
  "Every kind of fact",
  `All ${count} kinds of fact a .hari record can hold.`,
  "REFERENCE.md",
  [
    `A record holds the core kinds and one other set: ${domainList}. There are ${count} kinds in all. Most also take the same [shared fields](/reference/shared/).`,
    ...groups.map(({ label, about, kinds }) =>
      [
        `## ${label}`,
        about,
        `| Kind | What it says |\n| --- | --- |\n${kinds.map((kind) => `| [\`${kind.name}\`](/${kind.slug}/) | ${kind.about} |`).join("\n")}`,
      ].join("\n\n"),
    ),
  ].join("\n\n"),
);
writeFileSync(
  join(generated, "examples.json"),
  JSON.stringify(
    Object.entries(names)
      .filter(([name]) => existsSync(join(spec, `test/vectors/${name}.hari`)))
      .map(([name, label]) => ({
        name,
        label: label.charAt(0).toUpperCase() + label.slice(1),
      })),
  ),
);
writeFileSync(
  join(generated, "reference.json"),
  JSON.stringify(
    groups.map(({ label, kinds }) => ({
      label,
      items: kinds.map(({ slug, name }) => ({ slug, label: name })),
    })),
  ),
);
console.log(`Synced ${count} kinds from ${spec}`);
