import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";

import { openFile } from "../src/reader/file.ts";
import { readRecord } from "../src/reader/read.ts";

import type { Keys, Schemas } from "../src/reader/read.ts";

// The code printed in the guides, run as a reader of them would.
const root = join(import.meta.dirname, "..");
const published = (name: string) => join(root, "public/examples", name);
const load = (path: string) => JSON.parse(readFileSync(path, "utf8")) as unknown;

const EXPECTED = [
  "core/genesis/v0.1 signed by example-farm",
  "animal/identity/v0.1 signed by example-farm",
  "core/identifier/v0.1 signed by example-farm",
  "animal/health/v0.1 signed by example-vet",
  "",
].join("\n");

test("check.mjs checks the cow", () => {
  const out = execFileSync(
    process.execPath,
    [join(root, "examples/check.mjs"), published("clover.hari"), published("keys.json")],
    { encoding: "utf8" },
  );
  assert.equal(out, EXPECTED);
});

const hasUv = spawnSync("uv", ["--version"]).status === 0;
test("check.py checks the cow", { skip: !hasUv && "uv isn't installed" }, () => {
  const out = execFileSync(
    "uv",
    ["run", "--no-project", "--quiet", "--with", "cryptography", "--with", "rfc8785", "python",
      join(root, "examples/check.py"), published("clover.hari"), published("keys.json")],
    { encoding: "utf8" },
  );
  assert.equal(out, EXPECTED);
});

test("make.mjs makes a record this site reads", async () => {
  const folder = mkdtempSync(join(tmpdir(), "hari-"));
  try {
    execFileSync(process.execPath, [join(root, "examples/make.mjs")], { cwd: folder });
    const { record } = await openFile(
      new Uint8Array(readFileSync(join(folder, "biscuit.hari"))),
    );
    const reading = await readRecord(
      record,
      load(join(folder, "keys.json")) as Keys,
      load(join(root, "src/generated/schemas.json")) as Schemas,
    );
    assert.deepEqual(reading.problems, []);
    assert.deepEqual(reading.facts.map(({ level }) => level), [1, 1, 1]);
  } finally {
    rmSync(folder, { recursive: true, force: true });
  }
});
