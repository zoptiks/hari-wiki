import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

import { openFile } from "../src/reader/file.ts";
import { canonical, parseStrict } from "../src/reader/json.ts";
import { readRecord } from "../src/reader/read.ts";

import type { HariRecord, Keys, Schemas } from "../src/reader/read.ts";

// The published example files and answers, copied here by `pnpm sync`.
const root = join(import.meta.dirname, "..");
const bytes = (path: string) =>
  new Uint8Array(readFileSync(join(root, "public/examples", path)));
const json = (path: string) =>
  JSON.parse(readFileSync(join(root, path), "utf8")) as unknown;
const keys = json("public/examples/keys.json") as Keys;
const schemas = json("src/generated/schemas.json") as Schemas;
const NAMES = [
  "clover",
  "dog",
  "house",
  "building",
  "case",
  "suit",
  "machine",
  "ring",
  "learner",
  "research",
  "curriculum",
  "creative",
  "supply",
  "infrastructure",
  "health",
  "ai",
  "environment",
  "media",
  "logbook",
  "organization",
  "hardware",
  "estate",
  "cross-issuer",
  "checkpoint",
  "key-lifecycle",
];

for (const name of NAMES) {
  test(`gives the published answers for ${name}`, async () => {
    for (const file of [`${name}.hari`, `${name}.hari.zip`]) {
      const opened = await openFile(bytes(file));
      const reading = await readRecord(opened.record, keys, schemas);
      const expected = json(`public/examples/${name}.expected.json`) as {
        attachments: string[];
      };
      assert.deepEqual(reading.problems, []);
      assert.deepEqual(
        {
          id: reading.id,
          vocabulary: reading.vocabulary,
          withheld: reading.withheld,
          attachments: expected.attachments,
          facts: reading.facts.map((fact) => ({
            kind: fact.kind,
            digest: fact.digest,
            level: fact.level,
            signedBy: fact.signatures.flatMap(({ check, party }) =>
              check === "good" ? [party] : [],
            ),
            isDisputed: fact.isDisputed,
            isRetracted: fact.isRetracted,
          })),
        },
        expected,
      );
      assert.deepEqual(
        [...opened.attachments],
        opened.isPacked ? expected.attachments : [],
      );
    }
  });
}

const clover = async () =>
  structuredClone((await openFile(bytes("clover.hari"))).record) as HariRecord;

test("notices a changed fact, and not a changed layout", async () => {
  const record = await clover();
  const fact = record.statements[1]!;
  fact.statement.predicate = Object.fromEntries(
    Object.entries(fact.statement.predicate).reverse(),
  );
  const same = await readRecord(record, keys, schemas);
  assert.equal(same.facts[1]?.signatures[0]?.check, "good");

  fact.statement.predicate.callName = "Daisy";
  const changed = await readRecord(record, keys, schemas);
  assert.equal(changed.facts[1]?.signatures[0]?.check, "broken");
  assert.equal(changed.facts[1]?.level, 0);
});

test("trusts nobody it doesn't know", async () => {
  const { facts } = await readRecord(await clover(), {}, schemas);
  assert.ok(facts.every(({ level }) => level === 0));
  assert.equal(facts[0]?.signatures[0]?.check, "unknown-key");
});

test("skips what it can't read, and says so", async () => {
  const cases: [string, (record: HariRecord) => void][] = [
    ["doesn't know the kind", ({ statements }) => {
      statements[1]!.statement.predicateType += "9";
    }],
    ["some other record", ({ statements }) => {
      statements[1]!.statement.subject[0]!.name = "urn:hari:sha256:0";
    }],
    ["don't fit", ({ statements }) => {
      statements[1]!.statement.predicate.bornOn = "2026-02-30";
    }],
    ["in the file twice", ({ statements }) => {
      statements.push(statements[1]!);
    }],
  ];
  for (const [reason, change] of cases) {
    const record = await clover();
    change(record);
    const { problems } = await readRecord(record, keys, schemas);
    assert.equal(problems.length, 1, reason);
    assert.match(problems[0]!.reason, new RegExp(reason));
  }
});

test("refuses a record that doesn't start where its id says", async () => {
  const record = await clover();
  record.statements[0]!.statement.predicate.nonce = "0".repeat(32);
  await assert.rejects(readRecord(record, keys, schemas), /fingerprint/);
});

test("refuses a repeated field, a hidden one and broken text", () => {
  assert.throws(() => parseStrict('{"a": {"b": 1, "\\u0062" : 2}}'), /twice/);
  assert.deepEqual(parseStrict('[{"a": "{\\"a\\":1"}, {"a": 2}]'), [
    { a: '{"a":1' },
    { a: 2 },
  ]);
  assert.throws(() => canonical(JSON.parse('{"__proto__": 1}')), /__proto__/);
  assert.throws(() => canonical("\ud800"), /broken/);
  assert.equal(canonical({ b: [1e30, 4.5], "€": null, a: "€\n" }), '{"a":"€\\n","b":[1e+30,4.5],"€":null}');
});

test("refuses files that aren't ours", async () => {
  const text = (value: string) => new Uint8Array(new TextEncoder().encode(value));
  await assert.rejects(openFile(text("hello")), /isn't readable JSON/);
  await assert.rejects(readRecord({}, keys, schemas), /isn't a .hari record/);
});

test("catches silent omissions and fabricated withheld hashes with core/checkpoint", async () => {
  const record = structuredClone(
    (await openFile(bytes("checkpoint.hari"))).record,
  ) as HariRecord;
  // Remove a signed statement without adding its digest to withheld
  record.statements.splice(2, 1);
  const reading = await readRecord(record, keys, schemas);
  assert.equal(reading.problems.length, 1);
  assert.match(reading.problems[0]!.reason, /Silent omission detected/);

  // Adding a random 64-hex hash to withheld must NOT bypass digestsHash verification
  record.withheld = ["f".repeat(64)];
  const forged = await readRecord(record, keys, schemas);
  assert.equal(forged.problems.length, 1);
  assert.match(forged.problems[0]!.reason, /withheld digests mismatch/);
});

test("forged unverified timestamp does not restore a compromised key (C1)", async () => {
  const record = structuredClone(
    (await openFile(bytes("key-lifecycle.hari"))).record,
  ) as HariRecord;
  record.statements[2]!.signatures[0]!.timestamp = {
    type: "rfc3161",
    time: "2026-01-01T00:00:00Z",
    proof: "AAAA",
  };
  const reading = await readRecord(record, keys, schemas);
  assert.equal(reading.facts[2]?.level, 0);
  assert.equal(reading.facts[2]?.signatures[0]?.check, "revoked");
});
