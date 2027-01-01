import { DISPLAY } from "../generated/vocabularies.ts";
import { SHARED } from "./read.ts";

/** Words for people: what a fact is called, and the gist of what it says. */

const words = (name: string) =>
  name
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replaceAll("_", " ")
    .toLowerCase();
export const sentence = (name: string) => {
  const text = words(name);
  return text.charAt(0).toUpperCase() + text.slice(1);
};

const TITLES: Record<string, string> = {
  "core/genesis": "Record started",
  "core/party": "Who someone is",
  "core/link": "Link to another record",
  "core/checkpoint": "Completeness checkpoint",
  "case/check": "File check",
};
export const titleOf = (kind: string) =>
  TITLES[kind] ?? DISPLAY[kind]?.label ?? sentence(kind.split("/")[1] ?? kind);

const short = (value: string) =>
  /^(urn:hari:sha256:)?[0-9a-f]{64}$/.test(value)
    ? `${value.replace("urn:hari:sha256:", "").slice(0, 8)}…`
    : value;

export function textOf(value: unknown): string {
  if (value === true) return "yes";
  if (value === false) return "no";
  if (Array.isArray(value)) return value.map(textOf).join(", ");
  if (typeof value === "object" && value !== null) {
    return Object.values(value).map(textOf).join(" ");
  }
  return short(String(value));
}

function fieldPath(predicate: Record<string, unknown>, path: string | undefined): string {
  if (!path) return "";
  let current: unknown = predicate;
  for (const part of path.split(".")) {
    if (typeof current !== "object" || current === null) return "";
    current = (current as Record<string, unknown>)[part];
  }
  return current === undefined ? "" : textOf(current);
}

/** The fields that belong to this kind, with names a person would use. */
export const fieldsOf = (predicate: Record<string, unknown>) =>
  Object.entries(predicate)
    .filter(([name]) => !SHARED.includes(name))
    .map(([name, value]) => ({ name: sentence(name), text: textOf(value) }));

/** One line that says what the fact says. */
export function gistOf(kind: string, predicate: Record<string, unknown>): string {
  const get = (name: string) =>
    predicate[name] === undefined ? "" : textOf(predicate[name]);
  const join = (...parts: string[]) => parts.filter(Boolean).join(", ");
  switch (kind) {
    case "core/genesis": {
      const vocab = get("vocabulary");
      const article = /^[aeiou]/.test(vocab) ? "an" : "a";
      return `About ${article} ${vocab}`;
    }
    case "core/identifier":
      return predicate.identifier && typeof predicate.identifier === "object"
        ? `${textOf((predicate.identifier as Record<string, unknown>).value)}`
        : "";
    case "core/endorsement":
      return `${sentence(get("verdict"))} ${get("verdict") === "agrees" ? "with " : ""}statement ${get("statement")}`;
    case "core/retraction":
      return `Takes back statement ${get("statement")}`;
    case "core/checkpoint":
      return `Sequence ${get("sequence")}: ${get("statementCount")} signed statements`;
    case "core/link":
      return `${sentence(get("relation"))} record ${get("record")}`;
    case "core/party":
      return join(get("name"), get("capacity"));
    case "core/measurement":
      return `${sentence(get("quantity"))} ${get("value")} ${get("unit")}`;
    case "animal/identity":
      return join(get("callName"), get("scientificName"), get("sex"), get("bornOn") && `born ${get("bornOn")}`);
    case "property/location":
      return join(get("street"), get("city"), get("region"), get("country"));
    case "property/disclosure":
      return `${sentence(get("subject"))}? ${sentence(get("answer"))}`;
    case "case/participant":
      return `${sentence(get("role"))} ${get("event")}`;
    case "case/custody":
      return `${sentence(get("action"))}: item ${get("statement")}`;
    case "case/check":
      return predicate.isMatch ? "The file still matches" : "The file has changed";
    default: {
      const hint = DISPLAY[kind];
      if (hint) {
        const title = fieldPath(predicate, hint.titleField);
        const status = fieldPath(predicate, hint.statusField);
        const summary = fieldPath(predicate, hint.summaryField);
        const cat = fieldPath(predicate, hint.categoryField);
        const primary = title || (cat ? sentence(cat) : "");
        const detail = status ? sentence(status) : summary;
        if (primary) return [primary, detail].filter(Boolean).join(": ");
        if (detail) return detail;
      }
      const title = get("title");
      if (title) return [title, get("result")].filter(Boolean).join(": ");
      return fieldsOf(predicate)
        .slice(0, 3)
        .map(({ text }) => text)
        .join(", ");
    }
  }
}
