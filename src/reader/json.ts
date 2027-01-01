/** JSON with the two rules a signature needs: one way to write it, one meaning. */

/** A value in canonical form, as RFC 8785 defines it. Throws if it has none. */
export function canonical(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(canonical).join(",")}]`;
  if (typeof value === "object" && value !== null) {
    const keys = Object.keys(value).sort();
    if (keys.includes("__proto__")) throw new Error("A field is named __proto__");
    const fields = value as Record<string, unknown>;
    return `{${keys.map((key) => `${canonical(key)}:${canonical(fields[key])}`).join(",")}}`;
  }
  if (typeof value === "string" && /\p{Surrogate}/u.test(value)) {
    throw new Error("Some text is broken");
  }
  if (typeof value === "number" && !Number.isFinite(value)) {
    throw new Error("A number is too large");
  }
  const text = JSON.stringify(value);
  if (text === undefined) throw new Error("This can't be written as JSON");
  return text;
}

/** Parses JSON, and refuses an object that has the same key twice. */
export function parseStrict(text: string): unknown {
  const value: unknown = JSON.parse(text);
  // The text is valid JSON from here on, so a string before a colon is a key.
  const open: Set<string>[] = [];
  for (const [token, colon] of text.matchAll(
    /"[^"\\]*(?:\\.[^"\\]*)*"(\s*:)?|[{}[\]]/g,
  )) {
    if (token === "{" || token === "[") open.push(new Set());
    else if (token === "}" || token === "]") open.pop();
    else if (colon) {
      const key = JSON.parse(token.slice(0, -colon.length)) as string;
      const keys = open.at(-1);
      if (keys?.has(key)) throw new Error(`The field "${key}" appears twice`);
      keys?.add(key);
    }
  }
  return value;
}
