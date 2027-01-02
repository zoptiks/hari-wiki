import schemasData from "../generated/schemas.json" with { type: "json" };
import { ROLES, VOCABULARY_INFO } from "../generated/vocabularies.ts";
import {
  buildAndSignRecord,
  generateSignerKey,
  packHariZip,
  prepareAttachment,
  STARTER_PRESETS,
} from "../reader/create.ts";
import { parseStrict } from "../reader/json.ts";
import { LEVELS, NAMESPACE, readRecord } from "../reader/read.ts";

import type {
  BrowserSigner,
  CreatedAttachment,
  CreatedBundle,
  DraftFact,
} from "../reader/create.ts";
import type { Schemas } from "../reader/read.ts";

interface JsonSchemaProp {
  type?: string;
  description?: string;
  enum?: string[];
  $ref?: string;
  maxLength?: number;
  items?: JsonSchemaProp;
}
interface KindSchema {
  required?: string[];
  properties?: Record<string, JsonSchemaProp>;
}
interface EditableFact {
  uid: number;
  kind: string;
  predicate: Record<string, unknown>;
  rawMode: boolean;
  rawText: string;
  attachments: CreatedAttachment[];
}

const creatorRoot = document.getElementById("creator");
if (creatorRoot) {
  const AUTO_FIELDS = new Set(["nonce", "recordedAt", "attachments"]);
  const SHARED_OPTIONAL = new Set([
    "method",
    "occurredOn",
    "occurredAt",
    "note",
    "marks",
    "codes",
  ]);
  const DOMAIN_VOCABS = VOCABULARY_INFO.filter((v) => v.name !== "core");
  const CORE_KINDS = (
    VOCABULARY_INFO.find((v) => v.name === "core")?.kinds ?? []
  )
    .filter((k) => k !== "genesis")
    .map((k) => `core/${k}`);

  const get = <T extends HTMLElement>(id: string) =>
    document.getElementById(id) as T;

  const vocabSelect = get<HTMLSelectElement>("vocabulary");
  const subjectKindSelect = get<HTMLSelectElement>("subject-kind");
  const partyInput = get<HTMLInputElement>("signer-party");
  const keyidInput = get<HTMLInputElement>("signer-keyid");
  const keyFingerprint = get("key-fingerprint");
  const roleChips = get("role-chips");
  const factsList = get("facts-list");
  const statusBox = get("status-box");
  const downloadActions = get("download-actions");
  const previews = get("previews");
  const previewHari = get("preview-hari");
  const previewKeys = get("preview-keys");

  const schemas = schemasData as Schemas;
  let signer: BrowserSigner | null = null;
  let lastBundle: CreatedBundle | null = null;
  let selectedRoles = new Set<string>();
  let facts: EditableFact[] = [];
  let nextUid = 1;

  function markDirty() {
    if (!lastBundle) return;
    lastBundle = null;
    downloadActions.hidden = true;
    statusBox.dataset.state = "";
    statusBox.textContent =
      "Changed since signing — click Sign & verify to update the signed file.";
  }

  function signedVocabulary(): string {
    const vocab =
      lastBundle?.record.statements[0]?.statement.predicate.vocabulary;
    return typeof vocab === "string" && vocab ? vocab : "record";
  }

  for (const vocab of DOMAIN_VOCABS) {
    const opt = document.createElement("option");
    opt.value = vocab.name;
    opt.textContent = `${vocab.name} (${vocab.status} · ${vocab.kinds.length} kinds)`;
    vocabSelect.append(opt);
  }

  function rolesForVocabulary(vocabulary: string): string[] {
    const prefix = `${vocabulary}:`;
    return Object.entries(ROLES)
      .filter(([, entries]) =>
        entries.some((entry) => entry.startsWith(prefix)),
      )
      .map(([role]) => role);
  }

  function renderSubjectKinds(vocabulary: string, preferred?: string) {
    const info = DOMAIN_VOCABS.find((v) => v.name === vocabulary);
    const kinds = info?.subjectKinds ?? ["item"];
    subjectKindSelect.replaceChildren();
    for (const sk of kinds) {
      const opt = document.createElement("option");
      opt.value = sk;
      opt.textContent = sk;
      subjectKindSelect.append(opt);
    }
    if (preferred && (kinds as readonly string[]).includes(preferred)) {
      subjectKindSelect.value = preferred;
    }
  }

  function renderRoleChips(vocabulary: string) {
    const relevant = rolesForVocabulary(vocabulary);
    roleChips.replaceChildren();
    for (const role of relevant) {
      const label = document.createElement("label");
      label.className = "role-chip";
      const cb = document.createElement("input");
      cb.type = "checkbox";
      cb.value = role;
      cb.checked = selectedRoles.has(role);
      cb.addEventListener("change", () => {
        if (cb.checked) selectedRoles.add(role);
        else selectedRoles.delete(role);
        markDirty();
      });
      label.append(cb, document.createTextNode(role));
      roleChips.append(label);
    }
  }

  function schemaFor(kind: string): KindSchema {
    return (schemas[`${NAMESPACE}${kind}/v0.1`] as KindSchema | undefined) ?? {};
  }

  function placeholderFor(name: string, prop: JsonSchemaProp): string {
    if (prop.$ref?.includes("party")) {
      return '{"id": "org-id", "kind": "organization"}';
    }
    if (prop.$ref?.includes("identifier")) {
      return '{"scheme": "iso11784", "value": "985112009912345"}';
    }
    if (prop.$ref?.includes("commitment")) {
      return '{"alg": "sha256", "value": "<64-hex>"}';
    }
    if (name.endsWith("On")) return "YYYY-MM-DD";
    if (name.endsWith("At")) return "2026-06-01T12:00:00Z";
    if (prop.type === "array") return '["item"]';
    if (prop.type === "object") return "{}";
    return "";
  }

  function isComplex(prop: JsonSchemaProp): boolean {
    return Boolean(
      prop.$ref || prop.type === "object" || prop.type === "array",
    );
  }

  function buildFieldControl(
    fact: EditableFact,
    name: string,
    prop: JsonSchemaProp,
    required: boolean,
  ): HTMLElement {
    const wrap = document.createElement("label");
    wrap.className = "field";
    const isWide =
      isComplex(prop) ||
      (prop.maxLength ?? 0) > 200 ||
      ["summary", "result", "note", "details"].includes(name);
    if (isWide) wrap.classList.add("span-full");

    const title = document.createElement("span");
    title.textContent = name;
    if (required) {
      const star = document.createElement("span");
      star.className = "req-star";
      star.textContent = "*";
      star.title = "Required";
      title.append(star);
    }
    wrap.append(title);

    const current = fact.predicate[name];

    if (prop.enum) {
      const select = document.createElement("select");
      if (!required) {
        const blank = document.createElement("option");
        blank.value = "";
        blank.textContent = "— optional —";
        select.append(blank);
      }
      for (const option of prop.enum) {
        const opt = document.createElement("option");
        opt.value = option;
        opt.textContent = option;
        select.append(opt);
      }
      select.value =
        typeof current === "string"
          ? current
          : required
            ? (prop.enum[0] ?? "")
            : "";
      if (required && !current && prop.enum[0]) {
        fact.predicate[name] = prop.enum[0];
      }
      select.addEventListener("change", () => {
        if (select.value) fact.predicate[name] = select.value;
        else delete fact.predicate[name];
        markDirty();
      });
      wrap.append(select);
    } else if (prop.type === "boolean") {
      const select = document.createElement("select");
      for (const [val, text] of [
        ["", "— unset —"],
        ["true", "true"],
        ["false", "false"],
      ]) {
        const opt = document.createElement("option");
        opt.value = val;
        opt.textContent = text;
        select.append(opt);
      }
      select.value = typeof current === "boolean" ? String(current) : "";
      select.addEventListener("change", () => {
        if (select.value === "true") fact.predicate[name] = true;
        else if (select.value === "false") fact.predicate[name] = false;
        else delete fact.predicate[name];
        markDirty();
      });
      wrap.append(select);
    } else if (prop.type === "integer" || prop.type === "number") {
      const input = document.createElement("input");
      input.type = "number";
      input.step = prop.type === "integer" ? "1" : "any";
      input.value = typeof current === "number" ? String(current) : "";
      input.addEventListener("input", () => {
        const trimmed = input.value.trim();
        if (!trimmed) delete fact.predicate[name];
        else {
          const parsed = Number(trimmed);
          if (Number.isFinite(parsed)) fact.predicate[name] = parsed;
        }
        markDirty();
      });
      wrap.append(input);
    } else if (isComplex(prop)) {
      const area = document.createElement("textarea");
      area.className = "mono";
      area.rows = 2;
      area.spellcheck = false;
      area.placeholder = placeholderFor(name, prop);
      area.value = current !== undefined ? JSON.stringify(current) : "";
      area.addEventListener("input", () => {
        const trimmed = area.value.trim();
        if (!trimmed) {
          delete fact.predicate[name];
          markDirty();
          return;
        }
        try {
          fact.predicate[name] = parseStrict(trimmed);
        } catch {
          fact.predicate[name] = trimmed;
        }
        markDirty();
      });
      wrap.append(area);
    } else if (isWide) {
      const area = document.createElement("textarea");
      area.rows = 2;
      area.placeholder = placeholderFor(name, prop);
      area.value = typeof current === "string" ? current : "";
      area.addEventListener("input", () => {
        const trimmed = area.value.trim();
        if (trimmed) fact.predicate[name] = trimmed;
        else delete fact.predicate[name];
        markDirty();
      });
      wrap.append(area);
    } else {
      const input = document.createElement("input");
      input.type = "text";
      input.placeholder = placeholderFor(name, prop);
      input.value = typeof current === "string" ? current : "";
      input.addEventListener("input", () => {
        const trimmed = input.value.trim();
        if (trimmed) fact.predicate[name] = trimmed;
        else delete fact.predicate[name];
        markDirty();
      });
      wrap.append(input);
    }

    if (prop.description) {
      const desc = document.createElement("span");
      desc.className = "field-desc";
      desc.textContent = prop.description;
      wrap.append(desc);
    }
    return wrap;
  }

  function renderFacts() {
    const vocab = vocabSelect.value;
    const vocabKinds = (
      DOMAIN_VOCABS.find((v) => v.name === vocab)?.kinds ?? []
    ).map((k) => `${vocab}/${k}`);

    factsList.replaceChildren();
    facts.forEach((fact, index) => {
      const card = document.createElement("div");
      card.className = "fact-card";

      const head = document.createElement("div");
      head.className = "fact-head";

      const kindSelect = document.createElement("select");
      kindSelect.ariaLabel = `Kind for fact ${index + 1}`;
      const ogDomain = document.createElement("optgroup");
      ogDomain.label = `${vocab} kinds`;
      for (const k of vocabKinds) {
        const opt = document.createElement("option");
        opt.value = k;
        opt.textContent = k;
        ogDomain.append(opt);
      }
      const ogCore = document.createElement("optgroup");
      ogCore.label = "core kinds";
      for (const k of CORE_KINDS) {
        const opt = document.createElement("option");
        opt.value = k;
        opt.textContent = k;
        ogCore.append(opt);
      }
      kindSelect.append(ogDomain, ogCore);
      kindSelect.value = fact.kind;
      kindSelect.addEventListener("change", () => {
        fact.kind = kindSelect.value;
        fact.predicate = {};
        fact.rawText = "{}";
        fact.attachments = [];
        markDirty();
        renderFacts();
      });

      const docLink = document.createElement("a");
      docLink.href = `/reference/${fact.kind}/`;
      docLink.target = "_blank";
      docLink.rel = "noopener";
      docLink.textContent = "Schema docs";

      const modeBtn = document.createElement("button");
      modeBtn.type = "button";
      modeBtn.className = "mini-btn";
      modeBtn.textContent = fact.rawMode ? "Form view" : "Raw JSON";
      modeBtn.addEventListener("click", () => {
        if (!fact.rawMode) {
          fact.rawText = JSON.stringify(fact.predicate, null, 2);
          fact.rawMode = true;
        } else {
          try {
            const parsed = parseStrict(fact.rawText);
            if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
              throw new Error("Raw JSON must be a JSON object.");
            }
            fact.predicate = parsed as Record<string, unknown>;
            fact.rawMode = false;
          } catch (err) {
            statusBox.dataset.state = "bad";
            statusBox.textContent = `Can't switch to Form view until Raw JSON is valid: ${err instanceof Error ? err.message : "invalid JSON"}`;
            return;
          }
        }
        renderFacts();
      });

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "mini-btn danger";
      removeBtn.textContent = "Remove";
      removeBtn.addEventListener("click", () => {
        facts = facts.filter((f) => f.uid !== fact.uid);
        markDirty();
        renderFacts();
      });

      head.append(kindSelect, docLink, modeBtn, removeBtn);
      card.append(head);

      if (fact.rawMode) {
        const area = document.createElement("textarea");
        area.className = "mono";
        area.rows = 7;
        area.spellcheck = false;
        area.value = fact.rawText;
        area.addEventListener("input", () => {
          fact.rawText = area.value;
          markDirty();
        });
        card.append(area);
      } else {
        const schema = schemaFor(fact.kind);
        const props = schema.properties ?? {};
        const reqSet = new Set(schema.required ?? []);
        const entries = Object.entries(props).filter(
          ([key]) => !AUTO_FIELDS.has(key),
        );

        const primary: [string, JsonSchemaProp][] = [];
        const extra: [string, JsonSchemaProp][] = [];
        for (const entry of entries) {
          const [key] = entry;
          const isReq = reqSet.has(key);
          const hasValue = fact.predicate[key] !== undefined;
          const isOwn = !SHARED_OPTIONAL.has(key);
          if (isReq || hasValue || (isOwn && primary.length < 6)) {
            primary.push(entry);
          } else {
            extra.push(entry);
          }
        }
        primary.sort(
          ([a], [b]) => Number(reqSet.has(b)) - Number(reqSet.has(a)),
        );

        const fieldsGrid = document.createElement("div");
        fieldsGrid.className = "fact-fields";
        for (const [key, prop] of primary) {
          fieldsGrid.append(
            buildFieldControl(fact, key, prop, reqSet.has(key)),
          );
        }
        card.append(fieldsGrid);

        if (extra.length > 0) {
          const details = document.createElement("details");
          details.className = "fact-extra";
          const summary = document.createElement("summary");
          summary.textContent = `More optional fields (${extra.length})`;
          const extraGrid = document.createElement("div");
          extraGrid.className = "fact-fields";
          for (const [key, prop] of extra) {
            extraGrid.append(buildFieldControl(fact, key, prop, false));
          }
          details.append(summary, extraGrid);
          card.append(details);
        }
      }

      const attachRow = document.createElement("div");
      attachRow.className = "attach-row";
      const fileLabel = document.createElement("label");
      fileLabel.className = "mini-btn";
      fileLabel.textContent = "+ Attach file (packed into .hari.zip)";
      const fileInput = document.createElement("input");
      fileInput.type = "file";
      fileInput.className = "sr-only";
      fileInput.addEventListener("change", async () => {
        const file = fileInput.files?.[0];
        if (!file) return;
        const buf = new Uint8Array(await file.arrayBuffer());
        const att = await prepareAttachment(
          file.name,
          file.type || "application/octet-stream",
          buf,
        );
        fact.attachments.push(att);
        markDirty();
        renderFacts();
      });
      fileLabel.append(fileInput);
      attachRow.append(fileLabel);

      for (const att of fact.attachments) {
        const pill = document.createElement("span");
        pill.className = "attach-pill";
        pill.textContent = `${att.name} (${att.sha256.slice(0, 8)}…)`;
        const del = document.createElement("button");
        del.type = "button";
        del.className = "mini-btn danger";
        del.textContent = "×";
        del.ariaLabel = `Remove ${att.name}`;
        del.addEventListener("click", () => {
          fact.attachments = fact.attachments.filter((a) => a !== att);
          markDirty();
          renderFacts();
        });
        pill.append(del);
        attachRow.append(pill);
      }
      card.append(attachRow);

      factsList.append(card);
    });
  }

  async function ensureKey(forceNew = false) {
    if (!signer || forceNew) {
      signer = await generateSignerKey(
        partyInput.value || "me",
        [...selectedRoles],
        forceNew ? undefined : keyidInput.value || undefined,
      );
      keyidInput.value = signer.keyid;
      keyFingerprint.textContent = `Ed25519 · ${signer.knownKey.publicKey.slice(0, 14)}…`;
    } else {
      signer = {
        ...signer,
        keyid: keyidInput.value.trim() || signer.keyid,
        knownKey: {
          ...signer.knownKey,
          party: partyInput.value.trim() || "me",
          roles: [...selectedRoles],
        },
      };
    }
    return signer;
  }

  async function signAndVerify() {
    try {
      const activeSigner = await ensureKey(false);
      const drafts: DraftFact[] = [];
      const allAttachments: CreatedAttachment[] = [];

      for (let i = 0; i < facts.length; i++) {
        const f = facts[i]!;
        let pred: Record<string, unknown>;
        if (f.rawMode) {
          const parsed = parseStrict(f.rawText);
          if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
            throw new Error(`Fact ${i + 1} (${f.kind}) must be a JSON object.`);
          }
          pred = { ...(parsed as Record<string, unknown>) };
        } else {
          pred = { ...f.predicate };
        }
        if (f.attachments.length > 0) {
          pred.attachments = f.attachments.map(({ name, mediaType, sha256 }) => ({
            name,
            mediaType,
            sha256,
          }));
          allAttachments.push(...f.attachments);
        }
        drafts.push({ kind: f.kind, predicate: pred });
      }

      const bundle = await buildAndSignRecord(
        {
          vocabulary: vocabSelect.value,
          subjectKind: subjectKindSelect.value,
          facts: drafts,
          attachments: allAttachments,
        },
        activeSigner,
      );

      const reading = await readRecord(bundle.record, bundle.keys, schemas);
      lastBundle = bundle;

      previewHari.textContent = `${JSON.stringify(bundle.record, null, 2)}\n`;
      previewKeys.textContent = `${JSON.stringify(bundle.keys, null, 2)}\n`;
      previews.hidden = false;

      if (reading.problems.length > 0) {
        statusBox.dataset.state = "bad";
        statusBox.innerHTML = "";
        const title = document.createElement("strong");
        title.textContent = `Signed, but ${reading.problems.length} statement(s) failed validation:`;
        const list = document.createElement("ul");
        list.style.margin = "0.5rem 0 0 1.25rem";
        for (const p of reading.problems) {
          const li = document.createElement("li");
          li.textContent = `Statement ${p.statement}: ${p.reason}`;
          list.append(li);
        }
        statusBox.append(title, list);
        downloadActions.hidden = true;
      } else {
        const maxLevel = Math.max(...reading.facts.map((f) => f.level));
        statusBox.dataset.state = "good";
        statusBox.innerHTML = "";
        const line1 = document.createElement("div");
        const strong = document.createElement("strong");
        strong.textContent = "✓ Signed and verified locally";
        line1.append(
          strong,
          document.createTextNode(
            ` — ${reading.facts.length} statements · 0 problems · highest trust: Level ${maxLevel} (${LEVELS[maxLevel]})`,
          ),
        );
        const line2 = document.createElement("div");
        const idCode = document.createElement("code");
        idCode.textContent = bundle.record.id;
        line2.append(document.createTextNode("Record ID: "), idCode);
        statusBox.append(line1, line2);
        downloadActions.hidden = false;
      }
    } catch (err) {
      statusBox.dataset.state = "bad";
      const isOld =
        err instanceof DOMException && err.name === "NotSupportedError";
      statusBox.textContent = isOld
        ? "This browser doesn't support WebCrypto Ed25519 signing. Try a newer Chrome, Firefox, or Safari."
        : err instanceof Error
          ? err.message
          : "Could not sign this record.";
      downloadActions.hidden = true;
    }
  }

  function loadPreset(presetId: string) {
    const preset =
      STARTER_PRESETS.find((p) => p.id === presetId) ?? STARTER_PRESETS[0]!;
    for (const btn of document.querySelectorAll<HTMLButtonElement>(
      "#presets [data-preset]",
    )) {
      btn.setAttribute("aria-pressed", String(btn.dataset.preset === preset.id));
    }
    vocabSelect.value = preset.vocabulary;
    renderSubjectKinds(preset.vocabulary, preset.subjectKind);
    partyInput.value = preset.party;
    selectedRoles = new Set(preset.roles);
    renderRoleChips(preset.vocabulary);
    facts = preset.facts.map((f) => ({
      uid: nextUid++,
      kind: f.kind,
      predicate: structuredClone(f.predicate),
      rawMode: false,
      rawText: JSON.stringify(f.predicate, null, 2),
      attachments: [],
    }));
    renderFacts();
    void signAndVerify();
  }

  function downloadBlob(blob: Blob, filename: string) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  document.getElementById("presets")!.addEventListener("click", ({ target }) => {
    if (target instanceof HTMLButtonElement && target.dataset.preset) {
      loadPreset(target.dataset.preset);
    }
  });

  vocabSelect.addEventListener("change", () => {
    const vocab = vocabSelect.value;
    renderSubjectKinds(vocab);
    selectedRoles = new Set();
    renderRoleChips(vocab);
    const firstKind = DOMAIN_VOCABS.find((v) => v.name === vocab)?.kinds[0];
    facts = firstKind
      ? [
          {
            uid: nextUid++,
            kind: `${vocab}/${firstKind}`,
            predicate: {},
            rawMode: false,
            rawText: "{}",
            attachments: [],
          },
        ]
      : [];
    markDirty();
    renderFacts();
  });

  subjectKindSelect.addEventListener("change", () => markDirty());
  partyInput.addEventListener("input", () => markDirty());
  keyidInput.addEventListener("input", () => markDirty());

  get("regen-key").addEventListener("click", async () => {
    await ensureKey(true);
    await signAndVerify();
  });

  get("add-fact").addEventListener("click", () => {
    const vocab = vocabSelect.value;
    const kinds = (
      DOMAIN_VOCABS.find((v) => v.name === vocab)?.kinds ?? []
    ).map((k) => `${vocab}/${k}`);
    const unused =
      kinds.find((k) => !facts.some((f) => f.kind === k)) ??
      kinds[0] ??
      "core/identifier";
    facts.push({
      uid: nextUid++,
      kind: unused,
      predicate: {},
      rawMode: false,
      rawText: "{}",
      attachments: [],
    });
    markDirty();
    renderFacts();
  });

  get("sign-btn").addEventListener("click", () => void signAndVerify());

  get("dl-hari").addEventListener("click", () => {
    if (!lastBundle) return;
    downloadBlob(
      new Blob([`${JSON.stringify(lastBundle.record, null, 2)}\n`], {
        type: "application/json",
      }),
      `${signedVocabulary()}.hari`,
    );
  });

  get("dl-zip").addEventListener("click", () => {
    if (!lastBundle) return;
    const bytes = packHariZip(lastBundle.record, lastBundle.attachments);
    downloadBlob(
      new Blob([bytes], { type: "application/vnd.zoptiks.hari+zip" }),
      `${signedVocabulary()}.hari.zip`,
    );
  });

  get("dl-keys").addEventListener("click", () => {
    if (!lastBundle) return;
    downloadBlob(
      new Blob([`${JSON.stringify(lastBundle.keys, null, 2)}\n`], {
        type: "application/json",
      }),
      "keys.json",
    );
  });

  get("open-in-reader").addEventListener("click", () => {
    if (!lastBundle) return;
    const bytes = packHariZip(lastBundle.record, lastBundle.attachments);
    let binary = "";
    for (const byte of bytes) binary += String.fromCharCode(byte);
    try {
      sessionStorage.setItem("hari:created:name", `${signedVocabulary()}.hari.zip`);
      sessionStorage.setItem("hari:created:zip", btoa(binary));
      sessionStorage.setItem("hari:created:keys", JSON.stringify(lastBundle.keys));
      location.href = "/open/?created=1";
    } catch {
      sessionStorage.removeItem("hari:created:name");
      sessionStorage.removeItem("hari:created:zip");
      sessionStorage.removeItem("hari:created:keys");
      statusBox.dataset.state = "bad";
      statusBox.textContent =
        "This bundle is too large for browser tab handoff (attachments exceed sessionStorage quota). Download .hari.zip and keys.json, then drop them into Open a file.";
    }
  });

  for (const [btnId, pre] of [
    ["copy-hari", previewHari],
    ["copy-keys", previewKeys],
  ] as const) {
    const btn = get(btnId);
    btn.addEventListener("click", async (event) => {
      event.preventDefault();
      await navigator.clipboard.writeText(pre.textContent ?? "");
      const prev = btn.textContent;
      btn.textContent = "Copied";
      setTimeout(() => {
        btn.textContent = prev;
      }, 1500);
    });
  }

  loadPreset("dog");
}
