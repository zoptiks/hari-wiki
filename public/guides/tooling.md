# CLI tools & migration

> Zero-dependency Node.js tools in zoptiks/hari for verifying records, inspecting timelines, generating reference docs, and migrating Open Badges 3.0 credentials.

The specification repository ([`zoptiks/hari`](https://github.com/zoptiks/hari))
ships four zero-dependency Node.js scripts under `scripts/`. They require only
Node.js 20+ (no `npm install`) and cover verification, inspection, reference
generation, and credential migration.

## Verify records and schemas (`verify.mjs`)

Run the full conformance suite—schema audit, `REFERENCE.md` drift check, all 25
`.hari` and `.hari.zip` test vectors, security negative checks, and converter
round-trips—or verify a single `.hari` file of your own:

```sh
git clone https://github.com/zoptiks/hari.git
cd hari

# Full spec & vector conformance suite
node scripts/verify.mjs

# Verify a single .hari file against the schemas and your keys.json
node scripts/verify.mjs path/to/record.hari --keys path/to/keys.json
```

`verify.mjs` checks:

1. **Strict JSON parsing:** Rejects duplicate keys, lone surrogates, and
   `__proto__`.
2. **Schema & manifest sync:** Confirms every kind in `vocabularies.json` has a
   valid JSON Schema Draft 2020-12 file under `schema/` and matches
   `REFERENCE.md`.
3. **DSSEv1 + Ed25519 verification:** Canonicalizes each statement (RFC 8785),
   checks every signature, enforces key `validFrom`/`validUntil`/`revokedAt`
   and compromise rules, and validates signer-to-party binding.
4. **Trust levels & checkpoints:** Recomputes levels 0–4, verifies
   `core/checkpoint` completeness chains, and compares outputs against every
   `*.expected.json`.

## Inspect any record (`inspect.mjs`)

Print a human-readable timeline, trust levels, signers, disputes, retractions,
attachments, and `withheld` count for any `.hari` or `.hari.zip` file in your
terminal—or export a self-contained HTML report:

```sh
# Terminal summary
node scripts/inspect.mjs test/vectors/learner.hari --keys test/vectors/keys.json

# Self-contained offline HTML report
node scripts/inspect.mjs test/vectors/ring.hari.zip --keys test/vectors/keys.json --html ring-report.html
```

Passing `--keys` is recommended for real files; unexpected positional arguments
are rejected so a key file is never silently ignored. Because `inspect.mjs`
reads display hints from `vocabularies.json`, it formats records from all 20
vocabularies cleanly without domain-specific code.

## Migrate Open Badges 3.0 credentials (`convert-openbadges.mjs`)

Organizations already issuing [Open Badges 3.0](https://www.imsglobal.org/spec/ob/v3p0/)
or W3C Verifiable Credentials can convert them into an `.hari`
`education/credential` predicate while getting an explicit report of every
field that could not be mapped losslessly:

```sh
# Convert an Open Badges 3.0 JSON file into an education/credential predicate + loss report
node scripts/convert-openbadges.mjs badge.json --out credential-predicate.json

# Run the built-in round-trip converter self-test
node scripts/convert-openbadges.mjs --test
```

What the converter does:

- Maps issuer metadata and achievement details into an `education/credential`
  predicate (preserving alignment frameworks and target names in `codes`).
- Sets `method: "imported"` so your writer can wrap the predicate in a signed
  statement inside a learner's `education` record (alongside a `core/genesis`
  and optional `core/party` / `holderCommitment`).
- Returns a **loss report (`lost`)** listing any Open Badges fields (such as
  original VC proofs, `credentialStatus`, or external badge images) that were
  not carried over so nothing is silently dropped.

## Regenerate reference docs (`generate-reference.mjs`)

When proposing a new kind or editing a JSON Schema in `zoptiks/hari`:

```sh
node scripts/generate-reference.mjs
node scripts/verify.mjs
```

`generate-reference.mjs` rebuilds `REFERENCE.md` deterministically from
`schema/` and `vocabularies.json`. `verify.mjs` fails in CI if `REFERENCE.md`
is ever out of sync with the schemas.

## Running checks in CI

Add a lightweight GitHub Actions step to validate `.hari` files or custom
schemas in your own repository:

```yaml
- uses: actions/setup-node@v4
  with:
    node-version: "22"
- run: node scripts/verify.mjs path/to/record.hari --keys path/to/keys.json
```

Because the scripts have zero third-party dependencies, CI runs in a few
seconds with no package install step.

## Next steps

- Write and sign your own record in [Make your first record](https://hari.wiki/guides/make/).
- Embed verification in JavaScript or Python in
  [Read one in your app](https://hari.wiki/guides/read/).
- Inspect all 25 published vectors in [Example files](https://hari.wiki/examples/).
