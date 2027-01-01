import { gistOf, titleOf } from "./describe.ts";
import { LEVELS } from "./read.ts";

import type { Fact } from "./read.ts";

/** Builds an element. Text from a file is only ever set as text. */
export function element<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className = "",
  ...children: (Node | string)[]
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  node.append(...children);
  return node;
}

/** Who signed a fact, in words, and whether that is a warning. */
export function signers({ signatures }: Pick<Fact, "signatures">): {
  text: string;
  isBad: boolean;
} {
  if (signatures.some(({ check }) => check === "broken")) {
    return { text: "Changed after it was signed", isBad: true };
  }
  const good = signatures.flatMap(({ check, party }) =>
    check === "good" && party ? [party] : [],
  );
  if (good.length > 0) {
    return { text: `Signed by ${good.join(" and ")}`, isBad: false };
  }
  const revoked = signatures.find(({ check }) => check === "revoked");
  if (revoked) {
    return {
      text: `Signed with a revoked or expired key (${revoked.keyid})`,
      isBad: true,
    };
  }
  const [first] = signatures;
  return {
    text: first ? `Signed with a key you don't know, ${first.keyid}` : "Not signed",
    isBad: false,
  };
}

export const status = (fact: Fact) =>
  [
    fact.isDisputed ? "Disputed" : "",
    fact.isRetracted ? "Taken back" : "",
  ].filter(Boolean);

export function factRow(fact: Fact): HTMLElement {
  const bar = element("span", "bar");
  bar.setAttribute("aria-hidden", "true");
  for (let level = 1; level <= 4; level++) {
    bar.append(element("i", level <= fact.level ? "on" : ""));
  }
  const { text, isBad } = signers(fact);
  const who = element("span", "who", element("span", isBad ? "bad" : "", text));
  for (const word of status(fact)) who.append(". ", element("span", "bad", word));
  return element(
    "div",
    "fact",
    element("b", "", titleOf(fact.kind)),
    element("span", "gist", gistOf(fact.kind, fact.predicate)),
    who,
    element("span", "level", bar, `${fact.level}, ${LEVELS[fact.level]}`),
  );
}
