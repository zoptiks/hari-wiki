import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

import {
  buildAndSignRecord,
  generateSignerKey,
  packHariZip,
  prepareAttachment,
  STARTER_PRESETS,
} from "../src/reader/create.ts";
import { openFile } from "../src/reader/file.ts";
import { readRecord } from "../src/reader/read.ts";

import type { Schemas } from "../src/reader/read.ts";

const root = join(import.meta.dirname, "..");
const schemas = JSON.parse(
  readFileSync(join(root, "src/generated/schemas.json"), "utf8"),
) as Schemas;

test("all starter presets sign cleanly and pass full schema + signature verification", async () => {
  for (const preset of STARTER_PRESETS) {
    const signer = await generateSignerKey(preset.party, preset.roles);
    assert.match(signer.knownKey.publicKey, /^[A-Za-z0-9+/]{43}=$/);

    const bundle = await buildAndSignRecord(
      {
        vocabulary: preset.vocabulary,
        subjectKind: preset.subjectKind,
        facts: preset.facts,
      },
      signer,
    );

    const reading = await readRecord(bundle.record, bundle.keys, schemas);
    assert.deepEqual(
      reading.problems,
      [],
      `preset "${preset.id}" had problems: ${JSON.stringify(reading.problems)}`,
    );
    assert.equal(reading.vocabulary, preset.vocabulary);
    assert.equal(reading.facts.length, preset.facts.length + 1);
    for (const fact of reading.facts) {
      assert.equal(fact.signatures[0]?.check, "good");
      assert.ok(fact.level >= 1, `expected level >= 1 for ${preset.id}/${fact.kind}`);
    }
    // Every preset includes a qualified role for at least one fact -> Level 3
    assert.ok(
      reading.facts.some((f) => f.level >= 3),
      `expected at least one Level 3 fact for preset "${preset.id}"`,
    );
  }
});

test("packHariZip round-trips through openFile and verifies packed attachments", async () => {
  const signer = await generateSignerKey("example-owner", []);
  const bytes = new TextEncoder().encode("Signed lab report content");
  const buf = new Uint8Array(new ArrayBuffer(bytes.byteLength));
  buf.set(bytes);
  const att = await prepareAttachment("report.txt", "text/plain", buf);

  const bundle = await buildAndSignRecord(
    {
      vocabulary: "animal",
      subjectKind: "individual",
      facts: [
        {
          kind: "animal/identity",
          predicate: {
            callName: "Pip",
            attachments: [
              { name: att.name, mediaType: att.mediaType, sha256: att.sha256 },
            ],
          },
        },
      ],
      attachments: [att],
    },
    signer,
  );

  const zipped = packHariZip(bundle.record, bundle.attachments);
  const opened = await openFile(zipped);
  assert.equal(opened.isPacked, true);
  assert.equal(opened.attachments.has(att.sha256), true);

  const reading = await readRecord(opened.record, bundle.keys, schemas);
  assert.deepEqual(reading.problems, []);
  assert.equal(reading.facts.length, 2);
});
