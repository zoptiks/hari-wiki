import examplesList from "../generated/examples.json" with { type: "json" };
import schemasData from "../generated/schemas.json" with { type: "json" };
import { fieldsOf, gistOf, sentence, textOf } from "../reader/describe.ts";
import { openFile } from "../reader/file.ts";
import { parseStrict } from "../reader/json.ts";
import { readRecord } from "../reader/read.ts";
import { element, factRow } from "../reader/render.ts";

import type { OpenedFile } from "../reader/file.ts";
import type { Fact, Keys, KnownKey, Reading, Schemas } from "../reader/read.ts";

const openerRoot = document.getElementById("opener");
if (openerRoot) {
  const get = <T extends HTMLElement>(id: string) =>
    document.getElementById(id) as T;
  const result = get("result");
  const error = get("error");
  const drop = get("drop");

  let keys: Keys = {};
  let current: { name: string; file: OpenedFile } | null = null;
  const schemas = schemasData as Schemas;
  const load = (path: string) =>
    fetch(path).then((response) => {
      if (!response.ok) {
        throw new Error("Part of this page didn't load. Try again.");
      }
      return response;
    });
  const ready = load("/examples/keys.json").then(
    (response) => response.json() as Promise<Keys>,
  );
  ready.catch(() => undefined);

  const ABOUT: Record<string, string> = {
    animal: "An animal",
    property: "A property",
    case: "A legal case",
    machinery: "A machine",
    valuable: "A valuable item",
    education: "A learner's education record",
    research: "A research record",
    curriculum: "A curriculum",
    creative: "A creative work",
    supply: "A supply-chain lot",
    infrastructure: "A civil asset",
    health: "A clinical health summary",
    ai: "An AI model",
    environment: "An environmental project",
    media: "A media record",
    logbook: "A professional logbook",
    organization: "An organization",
    hardware: "A hardware device",
    estate: "An estate or trust",
  };

  function nameOf({ vocabulary, facts }: Reading): string {
    const from = (kind: string) =>
      facts.find((fact) => fact.kind === kind && !fact.isRetracted);
    const place = from("property/location");
    const candidate =
      from("animal/identity")?.predicate.callName ??
      from("case/caption")?.predicate.title ??
      (place && gistOf(place.kind, place.predicate)) ??
      from("machinery/specification")?.predicate.model ??
      from("valuable/description")?.predicate.title ??
      from("education/credential")?.predicate.title ??
      from("research/publication")?.predicate.title ??
      from("research/preregistration")?.predicate.title ??
      from("curriculum/overview")?.predicate.title ??
      from("creative/work")?.predicate.title ??
      from("supply/specification")?.predicate.name ??
      from("infrastructure/design")?.predicate.title ??
      from("ai/model_card")?.predicate.name ??
      from("environment/site")?.predicate.title ??
      from("media/capture")?.predicate.title ??
      from("logbook/profile")?.predicate.profession ??
      from("organization/formation")?.predicate.legalName ??
      from("hardware/build")?.predicate.model ??
      from("estate/instrument")?.predicate.title ??
      from("core/party")?.predicate.name;
    return textOf(candidate ?? ABOUT[vocabulary] ?? "A record");
  }

  const count = (many: number, one: string, more: string) =>
    `${many} ${many === 1 ? one : more}`;

  function details(fact: Fact, file: OpenedFile): HTMLElement {
    const list = element("dl");
    const add = (name: string, text: string, className = "") =>
      list.append(element("dt", "", name), element("dd", className, text));
    for (const { name, text } of fieldsOf(fact.predicate)) add(name, text);
    for (const name of [
      "occurredOn",
      "occurredAt",
      "note",
      "marks",
      "codes",
      "method",
      "recordedAt",
    ]) {
      if (fact.predicate[name] !== undefined) {
        add(sentence(name), textOf(fact.predicate[name]));
      }
    }
    const attached = fact.predicate.attachments;
    for (const item of Array.isArray(attached) ? attached : []) {
      const { name, sha256 } = item as { name: string; sha256: string };
      const isHere = file.attachments.has(sha256);
      add(
        "Attachment",
        isHere
          ? `${name}, packed in this file and unchanged`
          : file.isPacked
            ? `${name}, missing from this file or changed`
            : `${name}, not included in a plain .hari`,
        !isHere && file.isPacked ? "bad" : "",
      );
    }
    add("Fingerprint", fact.digest);
    return element(
      "div",
      "more",
      list,
      element("pre", "", JSON.stringify(fact.predicate, null, 2)),
    );
  }

  function show(name: string, file: OpenedFile, reading: Reading) {
    const facts = element("ol", "facts");
    for (const fact of reading.facts) {
      facts.append(
        element(
          "li",
          "",
          element(
            "details",
            "",
            element("summary", "", factRow(fact)),
            details(fact, file),
          ),
        ),
      );
    }
    const about = [
      ABOUT[reading.vocabulary] ?? reading.vocabulary,
      count(reading.facts.length, "fact", "facts"),
      reading.withheld > 0
        ? `${count(reading.withheld, "fact", "facts")} left out of this copy`
        : "",
    ].filter(Boolean);
    const parts: HTMLElement[] = [
      element("h2", "", nameOf(reading)),
      element("p", "", `${about.join(". ")}. From ${name}.`),
      element("p", "id", reading.id),
    ];
    const isStranger = reading.facts.every(({ signatures }) =>
      signatures.every(({ check }) => check === "unknown-key"),
    );
    if (isStranger) {
      parts.push(
        element(
          "p",
          "",
          'This page knows none of the keys used here, so it can\'t tell you who signed these facts. Add them under "Keys you know".',
        ),
      );
      const keysDetails = document.querySelector<HTMLDetailsElement>("#opener .keys");
      if (keysDetails) keysDetails.open = true;
    }
    if (reading.problems.length > 0) {
      parts.push(
        element(
          "ul",
          "problems",
          ...reading.problems.map(({ statement, reason }) =>
            element("li", "", `Statement ${statement}: ${reason}`),
          ),
        ),
      );
    }
    result.replaceChildren(...parts, facts);
  }

  function fail(reason: unknown) {
    const isOld =
      reason instanceof DOMException && reason.name === "NotSupportedError";
    error.textContent = isOld
      ? "This browser can't check Ed25519 signatures. Try a newer one."
      : reason instanceof Error
        ? reason.message
        : "This file can't be opened.";
    error.hidden = false;
    result.replaceChildren();
  }

  async function display() {
    if (!current) return;
    const { name, file } = current;
    const exampleKeys = await ready;
    const reading = await readRecord(
      file.record,
      { ...exampleKeys, ...keys },
      schemas,
    );
    error.hidden = true;
    show(name, file, reading);
  }

  async function open(name: string, source: Promise<ArrayBuffer>) {
    try {
      current = { name, file: await openFile(new Uint8Array(await source)) };
      await display();
      result.focus({ preventScroll: true });
      result.scrollIntoView({ block: "nearest" });
    } catch (reason) {
      current = null;
      fail(reason);
    }
  }

  const openLocal = (file: File | undefined) => {
    if (file) void open(file.name, file.arrayBuffer());
  };
  const openExample = (name: string) => {
    void open(
      `${name}.hari.zip`,
      load(`/examples/${name}.hari.zip`).then((response) =>
        response.arrayBuffer(),
      ),
    );
  };

  const input = get<HTMLInputElement>("file");
  input.addEventListener("change", () => {
    openLocal(input.files?.[0]);
    input.value = "";
  });
  for (const type of ["dragenter", "dragover"]) {
    addEventListener(type, (event) => {
      event.preventDefault();
      drop.classList.add("over");
    });
  }
  addEventListener("dragleave", (event) => {
    if (!(event as DragEvent).relatedTarget) drop.classList.remove("over");
  });
  addEventListener("drop", (event) => {
    event.preventDefault();
    drop.classList.remove("over");
    openLocal((event as DragEvent).dataTransfer?.files[0]);
  });
  document
    .querySelector("#opener .examples")!
    .addEventListener("click", ({ target }) => {
      if (target instanceof HTMLButtonElement && target.dataset.example) {
        openExample(target.dataset.example);
      }
    });

  const isKey = (value: unknown): value is KnownKey => {
    const key = value as KnownKey | null;
    return (
      typeof key?.publicKey === "string" &&
      /^[A-Za-z0-9+/]{43}=$/.test(key.publicKey) &&
      typeof key.party === "string" &&
      Array.isArray(key.roles)
    );
  };
  const keyInput = get<HTMLInputElement>("keys");
  keyInput.addEventListener("change", async () => {
    const status = get("keys-status");
    try {
      const added = parseStrict(
        (await keyInput.files?.[0]?.text()) ?? "",
      ) as object;
      if (!Object.values(added).length || !Object.values(added).every(isKey)) {
        throw new Error("not keys");
      }
      keys = { ...keys, ...(added as Keys) };
      status.textContent = `Added ${count(Object.keys(added).length, "key", "keys")}. They are forgotten when you leave this page.`;
      await display().catch(fail);
    } catch {
      status.textContent = "That isn't a keys.json file.";
    }
    keyInput.value = "";
  });

  const exampleNames = new Set(
    (examplesList as { name: string }[]).map((e) => e.name),
  );
  const params = new URLSearchParams(location.search);
  const asked = params.get("file");
  if (params.get("created") === "1") {
    const zipB64 = sessionStorage.getItem("hari:created:zip");
    const createdKeys = sessionStorage.getItem("hari:created:keys");
    const createdName =
      sessionStorage.getItem("hari:created:name") ?? "created.hari.zip";
    sessionStorage.removeItem("hari:created:zip");
    sessionStorage.removeItem("hari:created:keys");
    sessionStorage.removeItem("hari:created:name");
    if (zipB64) {
      if (createdKeys) {
        try {
          keys = { ...keys, ...(parseStrict(createdKeys) as Keys) };
          get("keys-status").textContent =
            "Loaded the ephemeral Ed25519 public key from Create a file.";
        } catch {
          // ignore malformed keys
        }
      }
      const binary = atob(zipB64);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
      void open(createdName, Promise.resolve(bytes.buffer));
    }
  } else if (asked && exampleNames.has(asked)) {
    openExample(asked);
  }
}
