import { parseStrict } from "../reader/json.ts";
import { checkSigned } from "../reader/read.ts";
import { signers } from "../reader/render.ts";

import type { Keys, Signed } from "../reader/read.ts";

interface Demo {
  file: string;
  from: string;
  to: string;
  text: string;
  signed: Signed;
}

const box = document.getElementById("demo");
if (box) {
  const get = <T extends HTMLElement>(id: string) =>
    document.getElementById(id) as T;
  const demos = JSON.parse(box.dataset.demos ?? "[]") as Demo[];
  const keys = JSON.parse(box.dataset.keys ?? "{}") as Keys;
  const text = get<HTMLTextAreaElement>("demo-text");
  const verdict = get("demo-verdict");
  let demo = demos[0]!;
  let turn = 0;

  async function check() {
    const mine = ++turn;
    let state = "good";
    let words: string;
    try {
      const predicate = parseStrict(text.value) as Record<string, unknown>;
      const { signatures } = await checkSigned(
        { ...demo.signed, statement: { ...demo.signed.statement, predicate } },
        keys,
      );
      const result = signers({ signatures });
      state = result.isBad ? "bad" : "good";
      words = result.isBad
        ? "Changed after it was signed. Don't trust this fact."
        : `${result.text}, and unchanged since.`;
    } catch (error) {
      const isOld =
        error instanceof DOMException && error.name === "NotSupportedError";
      state = "wait";
      words = isOld
        ? "This browser can't check Ed25519 signatures. Try a newer one."
        : "This isn't valid JSON at the moment.";
    }
    if (mine !== turn) return;
    verdict.dataset.state = state;
    if (verdict.textContent !== words) verdict.textContent = words;
  }

  function show(value: string) {
    text.value = value;
    void check();
  }

  box.addEventListener("click", ({ target }) => {
    if (!(target instanceof HTMLButtonElement) || !target.dataset.demo) return;
    demo = demos[Number(target.dataset.demo)]!;
    for (const button of box.querySelectorAll("[data-demo]")) {
      button.setAttribute("aria-pressed", String(button === target));
    }
    get("demo-file").textContent = demo.file;
    show(demo.text);
  });
  get("demo-lie").addEventListener("click", () =>
    show(demo.text.replace(demo.from, demo.to)),
  );
  get("demo-layout").addEventListener("click", () =>
    show(
      JSON.stringify(
        Object.fromEntries(
          Object.entries(JSON.parse(demo.text) as object).reverse(),
        ),
      ).replaceAll(",", ", "),
    ),
  );
  get("demo-reset").addEventListener("click", () => show(demo.text));
  text.addEventListener("input", () => void check());
  void check();
}
