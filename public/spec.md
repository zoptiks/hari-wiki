# The `.hari` format, v0.1 (draft)

One signed record for the whole life of an animal, property, legal case,
machine, valuable, learner, research study, curriculum, creative work,
supply-chain batch, civil asset, clinical summary, AI model, environmental
site, news capture, professional logbook, organization, regulated hardware
device or estate, in a file any program can read and check. One reader opens
all nineteen.

This is a draft. Anything in it may change before v1, so don't rely on a v0.1
file lasting. It takes its approach to JSON from
[CycloneDX](https://cyclonedx.org): one readable file, signed where it stands.

- [REFERENCE.md](https://hari.wiki/reference/): every kind and field, generated from `schema/` and `vocabularies.json`.
- [GLOSSARY.md](https://hari.wiki/glossary/): the words used here, in plain language.
- [GOVERNANCE.md](https://hari.wiki/governance/): who decides what changes.
- [`vocabularies.json`](https://hari.wiki/vocabularies.json): the vocabulary registry, maturity status and role rules.
- [`schema/`](https://github.com/zoptiks/hari/tree/main/schema): a JSON Schema for the record and for each kind.
- [`test/vectors/`](https://hari.wiki/examples/): example files to check a reader against.

It borrows its shape from software supply chains:

| Software                                    | `.hari`                                                |
| ------------------------------------------- | ------------------------------------------------------ |
| SBOM: what is this made of, and where from? | What it is, where it came from, what it's been through |
| in-toto attestation: one signed claim       | One signed statement about one fact                    |
| SLSA level: how far can this be trusted?    | Trust level 0 to 4, per fact                           |
| VEX: a later word on an earlier finding     | Endorsement, dispute, retraction                       |

One difference matters. An SBOM describes a build, which is finished. A life,
a house or a case goes on, so a record is never edited: it grows, one
statement at a time.

## The file

A `.hari` file is a JSON file. Open it in a text editor and read it, or load
it with any JSON library. It is UTF-8, and its media type is
`application/vnd.zoptiks.hari+json`.

```json
{
  "$schema": "https://w3id.org/hari/record/v0.1",
  "format": "hari",
  "specVersion": "0.1",
  "id": "urn:hari:sha256:<64 hex digits>",
  "statements": [
    {
      "statement": {
        "_type": "https://in-toto.io/Statement/v1",
        "subject": [
          { "name": "urn:hari:sha256:…", "digest": { "sha256": "…" } }
        ],
        "predicateType": "https://w3id.org/hari/animal/health/v0.1",
        "predicate": {
          "nonce": "5f0c…",
          "recordedAt": "2027-01-01T12:00:00Z",
          "occurredOn": "2026-12-30",
          "method": "observed",
          "category": "vaccination",
          "title": "Rabies",
          "batch": "A1234",
          "nextDueOn": "2027-12-30",
          "identifierChecked": {
            "scheme": "iso11784",
            "value": "985112003456789"
          }
        }
      },
      "signatures": [{ "keyid": "example-vet", "sig": "<base64>" }]
    }
  ],
  "withheld": ["<digest of a statement not shared here>"]
}
```

Each `statement` is an
[in-toto Statement v1](https://github.com/in-toto/attestation/blob/main/spec/v1/statement.md):
`subject` says whose record it belongs to, `predicateType` says what kind of
fact it is, and `predicate` holds the fact. `$schema` is optional, and lets an
editor check the file as you type.

`signatures` can be empty. A system with no keys can still export a record:
its facts are read at level 0 until someone who can sign takes them in.

### Photos and documents

A statement names its attachments by SHA-256, so the signature covers them
too: swap a photo and it no longer matches. The files themselves stay out of
the JSON. To send them along, pack a `.hari.zip`, which any computer opens:

```
mimetype               application/vnd.zoptiks.hari+zip, first and uncompressed
record.hari            the record
attachments/<sha256>   photos, certificates and filings the record names
```

Names for people to read live in the statement, never in the ZIP. A reader
ignores any other path, and refuses a file that would unpack to more than
250 MB. Given a `.hari` alone, it says which attachments it doesn't have.

### Signing

JSON can be written many ways, and a signature needs exactly one. So both the
signature and the digest are over the statement's canonical form, as
[RFC 8785](https://www.rfc-editor.org/rfc/rfc8785) (JCS) defines it: keys in
order, no spaces. A file can be indented, reordered or saved again by another
program and still check out. To check a statement:

1. Write `statement`, as received, in canonical form. Those UTF-8 bytes are
   the payload. Include any field you don't know.
2. Its digest is the SHA-256 of the payload. That names the statement.
3. What was signed is `DSSEv1 28 application/vnd.in-toto+json`, a space, the
   payload's length in bytes, a space, and the payload.
4. Check each `sig` against that with Ed25519.

That is how [DSSE](https://github.com/secure-systems-lab/dsse) signs, so a
statement turns into a DSSE envelope for in-toto tools with no new signature:
the payload in base64, the type above and the same signatures.

**A reader must refuse a file in which an object repeats a key.** Programs
differ on which value they keep, so a person could read one answer while the
signature covers another. Most JSON libraries let it through unless told not
to. Text with half a surrogate pair, and numbers too large for JSON, have no
canonical form, so a statement holding one is refused. So is a statement with a
field named `__proto__`, which many programs drop without saying so.

### Taking a record in

Two copies with the same `id` are the same record. To bring an app's copy up
to date, keep every statement from both, by digest, and every signature on
each. Drop from `withheld` what has now arrived. Importing a file twice then
changes nothing.

Never match on a name or a microchip alone, and never treat a file as true
because it opened: read the levels first.

### The id

in-toto names a subject by its digest, and a dog or a house has none. So the
first statement is a `core/genesis` statement, and its digest is the record's
id. No company issues it and no database has to exist for it to stay valid.

Every statement MUST carry `"_type": "https://in-toto.io/Statement/v1"`. The
first (`core/genesis`) statement MUST set `subject` to:

```json
[
  {
    "name": "urn:hari:genesis",
    "digest": {
      "sha256": "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"
    }
  }
]
```

where the digest is the SHA-256 of empty bytes. Every subsequent statement MUST
set `subject` to `[{ "name": record.id, "digest": { "sha256": genesisDigest } }]`.

Two people can start records for the same subject. Microchips, parcel numbers
and docket numbers are how that is noticed; joining two records is not in
v0.1.

## Vocabularies

A kind of statement is written `<vocabulary>/<kind>`, and its predicate type
is `https://w3id.org/hari/<vocabulary>/<kind>/v0.1`. Each kind has
its own version, so one can change without touching the rest.

| Vocabulary  | Status   | About                                                   | Kinds                                                                                                                        |
| ----------- | -------- | ------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `core`      | draft    | Anything                                                | `genesis`, `identifier`, `measurement`, `party`, `link`, `endorsement`, `retraction`, `checkpoint`                           |
| `animal`    | draft    | An animal, or a group of them                           | `identity`, `parentage`, `health`, `genetic`, `care`, `welfare`, `reproduction`, `custody`, `death`                          |
| `property`  | draft    | A property, building, unit or land                      | `location`, `description`, `work`, `permit`, `inspection`, `disclosure`, `transfer`, `encumbrance`, `occupancy`              |
| `case`      | draft    | A legal matter                                          | `caption`, `participant`, `filing`, `hearing`, `evidence`, `custody`, `check`, `event`, `outcome`                            |
| `machinery` | proposal | A machine, vehicle, aircraft, vessel or component       | `specification`, `service`, `calibration`, `inspection`, `modification`, `incident`, `transfer`, `encumbrance`, `retirement` |
| `valuable`  | proposal | A piece of jewelry, gemstone, watch, art or collectible | `description`, `creation`, `authentication`, `condition`, `service`, `provenance`, `disclosure`, `encumbrance`, `valuation`, `loss` |
| `education`      | proposal | A learner's education, training and licensing                       | `enrollment`, `coursework`, `credential`, `assessment`, `license`, `experience`, `work`, `honor`, `standing`                 |
| `research`       | proposal | A study, paper, dataset, trial or research artifact                 | `preregistration`, `ethics`, `funding`, `contributor`, `artifact`, `review`, `publication`, `replication`, `correction`      |
| `curriculum`     | proposal | A degree program, course, module or competency framework            | `overview`, `outcome`, `module`, `material`, `assessment`, `accreditation`, `alignment`, `revision`, `retirement`            |
| `creative`       | proposal | Fine art, photography, music, film, literature or digital work      | `work`, `contributor`, `edition`, `rights`, `release`, `exhibition`, `attribution`, `derivative`                             |
| `supply`         | proposal | A batch, lot, product or raw material in a supply chain             | `origin`, `specification`, `processing`, `testing`, `certification`, `custody`, `recall`, `disclosure`                       |
| `infrastructure` | proposal | A bridge, elevator, boiler, utility or building safety system       | `design`, `commissioning`, `inspection`, `load_rating`, `maintenance`, `incident`, `permit`, `decommissioning`               |
| `health`         | proposal | A patient-held longitudinal clinical summary                        | `condition`, `allergy`, `immunization`, `medication`, `procedure`, `observation`, `encounter`, `care_plan`, `directive`      |
| `ai`             | proposal | An AI model, checkpoint, dataset or deployed agent                  | `model_card`, `lineage`, `training`, `evaluation`, `compliance`, `incident`, `disclosure`, `deprecation`                     |
| `environment`    | proposal | A conservation site, carbon project, watershed or easement          | `site`, `baseline`, `issuance`, `audit`, `stewardship`, `reversal`, `retirement`, `restriction`                              |
| `media`          | proposal | A news photo, video capture, report or fact-checked claim           | `capture`, `source`, `verification`, `fact_check`, `publication`, `correction`, `custody`                                    |
| `logbook`        | proposal | A pilot, mariner, diver or skilled-trade career logbook             | `profile`, `entry`, `signoff`, `checkride`, `currency`, `incident`, `summary`                                                |
| `organization`   | proposal | A company, nonprofit, cooperative, association or HOA               | `formation`, `governance`, `resolution`, `officer`, `audit`, `filing`, `dissolution`                                         |
| `hardware`       | proposal | A regulated or security-critical hardware device                    | `build`, `attestation`, `firmware`, `seal`, `custody`, `vulnerability`, `decommission`                                       |
| `estate`         | proposal | An estate, trust, family archive or heirloom collection             | `instrument`, `fiduciary`, `inventory`, `witness`, `probate`, `distribution`, `closure`                                      |

The genesis statement names the record's vocabulary, and the id is the digest
of that statement, so a record can't change what it is about. Its JSON Schema
accepts any lowercase vocabulary and `subjectKind` identifier; known pairs,
maturity stages and generic viewer display hints (`display`) live in
`vocabularies.json` so adding a domain does not require republishing
`core/genesis`. A record holds `core` kinds and its own vocabulary's kinds. A
reader leaves out any other and says so, as it does with a kind or version it
doesn't know.

Every non-genesis kind accepts an optional `codes` array (using the
`identifier` shape) so apps can attach standardized classification codes such
as `unspsc`, `snomedct`, `isced` or `iso3166-2` alongside the plain-language
fields.

### One record pointing at another

`core/link` names another record by id, and can name particular statements in
it. A case can say which repair to which house it is about. The link sits in
the case's file only: the house's file, which a buyer will read, says nothing
of the case.

To hand over the other record as well, attach its `.hari` file like any
other file, or send the two side by side.

### Property

The file passes to the next owner. So no field asks for a tenant's name, the
rent or what anything cost, and `occupancy` says whether someone lives there,
never who. `location` is a statement of its own, so a copy can leave it out.
A `disclosure` can be answered "unknown"; a buyer or inspector can dispute it.

### Case

An item of evidence is named by the digest of its `evidence` statement.
`custody` and `check` point there through `statement`. Who opened or downloaded
a file is an access log, and stays in the app.

### Machinery

Like a property record, a machinery record passes to the next owner. Purchase
prices and repair costs have no place here. Operating hours, mileage and
physical tolerances go in `core/measurement`; `core/link` connects a
replaceable component, such as an engine, to the machine it sits in.

### Valuable

Purchase prices have no place here, so provenance and laboratory grading can
travel with a piece without exposing what anyone paid. Signed appraisals and
insured values live in their own `valuable/valuation` statement, usually marked
`confidential`, so an owner can share them with an insurer and leave them out
of a copy for a buyer. Past owners appear only as opaque party ids unless a
`core/party` statement names them, and a copy can leave those names out.

### Education

Because the subject is a person, the learner is named only in a `core/party`
statement and never inside individual courses, credentials or notes. To stop
one person presenting another person's degree or license, the issuer should
sign the learner's `core/party` statement, include a salted `holderCommitment`
on `education/credential` and `education/license`, or both. A reader should
warn when an authoritative education credential has no issuer-signed identity
binding. A learner can withhold `coursework` or `standing` statements when
sharing a signed `credential` or `license`.

### Research

A `research` record belongs to the study, paper, dataset or trial itself.
Authors and investigators appear only as opaque `party` ids with CRediT-style
roles (`research/contributor`); ethics approvals, peer reviews and independent
replications accumulate without overwriting earlier claims.

### Curriculum

A `curriculum` record captures what a program, course or framework required at
the time it was offered, along with `curriculum/accreditation` and alignments.
A learner's `education` record can point to it through `core/link`.

### Creative works

A `creative` record covers authorship, numbered editions, rights/licensing,
exhibitions and master-file attribution for visual art, photography, music,
film, literature or digital works. An individual physical object (such as one
signed canvas or print) can carry its own `valuable` record linked here via
`core/link`.

### Supply chain

A `supply` record tracks a batch, lot or raw material from `origin` through
`processing`, laboratory `testing`, `certification`, `custody` and `recall`.
Commercial purchase prices have no place here.

### Infrastructure

An `infrastructure` record holds the engineering `design`, `commissioning`,
stamped `load_rating`, statutory `inspection`, `maintenance`, `incident` and
operating `permit` history of a civil structure or safety system across
operator handovers. Contract costs have no place here.

### Health

Like `education`, a `health` record is about a person. The patient is named
only in `core/party`, billing and claim amounts have no place here, sensitive
entries can carry `marks` (`confidential`) and be withheld, and
`immunization`/`allergy` statements can carry a salted `holderCommitment`
alongside SNOMED CT, LOINC or RxNorm `codes`.

### AI, environment, media, logbook, organization, hardware and estate

These seven `proposal` vocabularies follow the same conventions:

- **`ai`**: model cards, training lineage, independent red-team evaluations,
  regulatory conformity (`statusCheck`) and safety incidents.
- **`environment`**: site baselines, registry issuances, independent MRV
  audits, reversals (such as wildfires) and credit retirements.
- **`media`**: capture hashes and C2PA manifests, independent geolocation or
  fact-checks, corrections, and protected `media/source` entries marked
  `privileged` so public copies withhold them.
- **`logbook`**: portable pilot, mariner, diver and operator hours, checkrides
  and sign-offs with optional `holderCommitment`.
- **`organization`**: formation, bylaws, resolutions, officers, independent
  audits (financial, SOC 2, ISO 27001) and statutory filings (`statusCheck`).
- **`hardware`**: factory builds with CycloneDX/SPDX SBOM digests, TPM/FIPS
  attestations, firmware hashes, physical tamper seals, custody and VEX-style
  vulnerability notices.
- **`estate`**: wills/trusts, notarized witness attestations, non-priced
  asset inventories linked to `property`/`valuable`/`creative` records via
  `core/link`, probate orders and distributions.

## Trust levels

Levels belong to facts, not to the record. The same record can hold a
laboratory-proven sire and an owner's guess at a birthday.

| Level | Means         | Needs                                                                     |
| ----- | ------------- | ------------------------------------------------------------------------- |
| 0     | Unverified    | No valid signature from a signer the reader knows                         |
| 1     | Claimed       | One known party signed it                                                 |
| 2     | Confirmed     | A second, different party agrees                                          |
| 3     | Authoritative | A party qualified for that kind signed or agreed                          |
| 4     | Proven        | A laboratory settled it, on a sample tied to an identifier on this record |

**A level says who stands behind a fact. It never says that the fact is true,
or that a court would admit it.** Admissibility is for a judge, and a level 1
exhibit may be the one that counts.

**The reader decides who is qualified.** A record can't say "this signer is a
vet". Each reader keeps its own list of keys and roles.

| Role            | Qualified for                                                                                                                                                                                                         |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `vet`           | Animal: identifiers, identity, health, reproduction, welfare, death                                                                                                                                                   |
| `registry`      | Animal: identifiers, identity, parentage, custody. Property: identifiers, location, transfer, encumbrance. Machinery: identifiers, transfer, encumbrance. Valuable: identifiers, provenance, encumbrance, loss. Education: identifiers, credential, license |
| `laboratory`    | Animal: parentage, genetic. Property: disclosure. Machinery: calibration. Valuable: authentication                                                                                                                    |
| `authority`     | Animal: identifiers, identity, welfare, custody, death. Property: all but transfer, encumbrance, occupancy. Machinery: identifiers, inspection, modification, incident, retirement. Valuable: identifiers, encumbrance, loss. Education: identifiers, credential, license |
| `inspector`     | Property: description, work, inspection, disclosure. Machinery: specification, service, inspection, incident                                                                                                          |
| `surveyor`      | Property: identifiers, location, description                                                                                                                                                                          |
| `court`         | Case: identifiers, caption, participant, filing, hearing, outcome                                                                                                                                                     |
| `manufacturer`  | Machinery: identifiers, specification, modification. Valuable: identifiers, description, creation, service                                                                                                              |
| `authenticator` | Valuable: identifiers, description, creation, authentication, condition                                                                                                                                               |
| `appraiser`     | Valuable: condition, valuation                                                                                                                                                                                        |
| `institution`   | Education: identifiers, enrollment, coursework, credential, experience, work, honor, standing. Research: identifiers, preregistration, ethics, funding, contributor, artifact, correction. Curriculum: identifiers, overview, outcome, module, material, assessment, alignment, revision, retirement. Creative: exhibition, attribution |
| `examiner`      | Education: identifiers, assessment, credential, license                                                                                                                                                               |
| `publisher`     | Research: identifiers, review, publication, correction. Creative: identifiers, release, rights                                                                                                                        |
| `ethics_board`  | Research: ethics                                                                                                                                                                                                      |
| `accreditor`    | Curriculum: identifiers, accreditation, alignment                                                                                                                                                                     |
| `certifier`     | Supply: identifiers, certification, origin                                                                                                                                                                            |
| `engineer`      | Infrastructure: design, commissioning, load_rating, inspection, decommissioning                                                                                                                                       |
| `clinician`     | Health: condition, allergy, immunization, medication, procedure, observation, encounter, care_plan                                                                                                                    |
| `auditor`       | AI: evaluation, compliance. Environment: audit. Organization: audit. Hardware: attestation                                                                                                                            |
| `fact_checker`  | Media: verification, fact_check                                                                                                                                                                                       |
| `notary`        | Estate: witness, instrument                                                                                                                                                                                           |

*(The complete machine-readable role matrix for all 20 vocabularies lives in `vocabularies.json`.)*

When a statement names the authority that issued or created it (as registered
in `authorityPartyFields` in `vocabularies.json`, including `issuer`,
`institution`, `body`, `maker`, `board`, `publisher`, `provider`, `engineer`,
`developer`, `registry`, `instructor`, `examiner`, `auditor` and `witness`), a
signer's role only lifts the statement to level 3 if the signer's `party` in
the reader's trust policy matches that party id (except for an independent
`registry` or `authority`). A trusted university cannot sign a level 3 degree
claiming a different university as `issuer`.

A retracted endorsement or dispute MUST be ignored when computing confirmation,
qualification or disputed status.

No role lifts case evidence, case custody or a file check above level 2.
**Only an animal's identity, parentage and genetics can reach level 4.** To
reach level 4, a party holding the `laboratory` role MUST itself sign a
statement (either the original statement or a non-retracted `agrees`
endorsement) carrying `"method": "laboratory"` and an `identifierChecked` whose
`(scheme, value)` is currently active on the record (judged by the latest
non-retracted `core/identifier` statement—a later `"status": "removed"` cancels
an earlier `"applied"`). DNA ties a sample to its animal; nothing does that for
a paint chip, a serial plate, a grading report or an exhibit.

**A level is never stored.** It is worked out each time from the signatures,
so nobody can write a higher one into the file.

## Leaving something out

Every fact is its own statement, so a holder can share some and not others.
`withheld` lists the digests of what was left out. The random `nonce` stops
anyone guessing a fact from its digest.

A writer leaves out more than it is asked to, because what remains could give
the rest away:

- every statement about one left out: endorsements, custody, file checks;
- the earlier versions that it corrected;
- the original, when its retraction is left out, so that nothing looks as if
  it still stood;
- the name of a party that nothing left in the copy mentions;
- anything this version can't read, since nobody can say what it gives away.

A writer sharing a case starts from `marks`: by default everything marked
`privileged` or `work_product`. It also leaves out an unmarked statement that
names a marked file, unless that statement is the correction that lifted the
mark. Something first recorded openly and later corrected to privileged is
left out in both versions.

`core/genesis` can't be left out, so it has no note and no attachments. Any
other statement can carry marks, `core` ones included: an expert's name can be
as privileged as their report.

What it can't do:

- **Read for meaning.** An unmarked note that quotes a privileged letter goes
  out. So does an unmarked copy of a marked file saved again with other bytes.
- **Hide that there is more.** The reader sees how many statements are
  missing, not what they are.
- **Call a copy back.** Marking something later changes only new copies.

Pack only the files that the statements left in the copy name.

## Checkpoints, live status and long-lived keys

### Catching silent omissions (`core/checkpoint`)

A signer can append a `core/checkpoint` statement committing to a monotonic
`sequence`, the `statementCount` of non-checkpoint statements they have made on
this record so far, and `digestsHash` (the SHA-256 of those sorted digests,
joined by newlines). When a signer's checkpoint is present in a copy, a reader
checks it against the statements bearing a cryptographically valid signature
from that party plus `withheld`:

- If a holder drops a statement without listing it in `withheld`, the count or
  digest mismatch catches it.
- When the number of missing statements equals the number of unique digests in
  `withheld`, the reader MUST recompute `digestsHash` over the union of present
  and `withheld` digests; fabricated hashes fail the check.
- When `withheld` contains more digests than are missing for that signer (for
  example, statements withheld from other signers), exact hash reconciliation
  may be inconclusive and readers should note that.
- A checkpoint only catches omissions when the checkpoint itself is present in
  the copy; dropping both a statement and the signer's checkpoint removes that
  check unless the recipient knows the expected checkpoint sequence.

For status-bearing facts where a later event could happen outside the file
(`education/license`, `valuable/loss`, `machinery/encumbrance`), a statement
may include an optional HTTPS `statusCheck` URL. When reading offline, readers
should present such facts as current only as of `recordedAt` and note that live
revocation, lien or theft registries were not checked.

### Key rotation, compromise and trusted time

Each signature object in `signatures[]` may carry an optional `timestamp`
(`type`: `rfc3161` or `rekor`, `time`, and base64 `proof`) proving the
signature existed at or before that time. The timestamp message imprint MUST be
the SHA-256 digest of the raw 64-byte Ed25519 signature bytes
(`SHA-256(base64_decode(signature.sig))`).

A reader MUST ignore `timestamp.time` unless it has cryptographically verified
`timestamp.proof` against a trusted TSA or transparency log and confirmed that
the imprint matches `signature.sig`. Readers that do not implement timestamp
proof verification MUST fail closed and treat `timestamp` as absent (optionally
warning that an unverified timestamp is present).

A reader's trust policy can attach `validFrom`, `validUntil`, `revokedAt` and
`revokedReason` (`superseded` or `compromised`) to each key:

- A **superseded** (cleanly rotated) key keeps validating statements signed
  before `validUntil` / `revokedAt`.
- A **compromised** key only validates statements that carry a
  **cryptographically verified** third-party `timestamp` strictly before
  `revokedAt`; untimestamped statements—and statements whose timestamp proof
  cannot be verified—drop to level 0.

## What a signature does not prove

- **That the statement is true.** It proves who said it, and that it hasn't
  been changed since.
- **That this is the animal, house or item in front of you.** Chips can be
  misread, moved or removed. `identifierChecked` records that someone read
  one.
- **When it was said.** `recordedAt` is the signer's own word. An evidence log
  needs better, and v0.1 doesn't have it: see below.
- **That nothing is missing.** `withheld` is the holder's own account of what
  was left out. A seller could drop the flood report and not list it. A buyer
  should ask about gaps.

## Privacy

- People and organizations appear as opaque ids. A name goes in a
  `core/party` statement of its own, which can be withheld or deleted without
  touching the facts. Whether to add one is the app's choice: a court needs
  names, and a child's pet record should have none.
- Names, emails and addresses don't belong in any other statement, `note`
  included: signed text can't be edited later. A property's `location` is the
  one exception.
- Records are not public, and there is no shared ledger. Deleting a record
  deletes it wherever its holder keeps it, but not copies already given out.

## Writing another reader

Anything that can parse JSON and check SHA-256 and Ed25519 can read a record.
There are JCS libraries for most languages. `test/vectors` holds example
records for every vocabulary plus protocol security vectors (`cross-issuer`,
`checkpoint`, `key-lifecycle`), along with `keys.json` and the facts and
levels a reader should find in each. `schema/` checks the shape of each
statement; REFERENCE.md lists the rules a JSON Schema can't express.

## Beside other standards

- **ICAR Animal Data Exchange** (ADE 1; livestock, JSON): identity,
  identifiers, weights and treatments can be carried both ways, and deaths
  out. ADE covers eight kinds of farm animal and has no signatures or trust
  levels, so a converter must list what it left behind, and what comes in is
  unsigned until the importer signs it as `imported`.
- **Spreadsheets**: one row per fact works for any record. Apply the rules
  for leaving things out before exporting.
- **ZIMS**, official studbooks, gem laboratories, aviation registries and
  university registrars stay the official source for the programs they run.
  Their numbers are held here as identifiers.
- **W3C Verifiable Credentials**, **Open Badges 3.0** and **CLR** can travel
  beside a record or be converted from it. An original signed VC JSON-LD can be
  carried as a SHA-256 attachment (`application/vc+ld+json`), and
  `scripts/convert-openbadges.mjs` converts `education/credential` statements
  both ways while listing everything that could not cross.
- **HL7 FHIR**, **GS1 EPCIS**, **C2PA**, **ORCID / DOI / Crossref**, and
  **1EdTech CASE** remain the operational standards in their sectors; `.hari`
  carries their identifiers in `core/identifier` and `codes` and wraps signed
  exports as SHA-256 attachments.

## Open before v1

1. Registering the media types with IANA.
2. Verifying RFC 3161 / Rekor `timestamp` proofs cryptographically (the shape
   and key-window rules are in place; full ASN.1 / transparency-log proof
   verification is left for v1 libraries).
3. Consolidating shared asset lifecycle kinds (`transfer`, `encumbrance`,
   `disclosure`, `inspection`) across `property`, `machinery` and `valuable`
   if v0.2 introduces a shared asset profile.
4. Joining two records of one subject; splitting and merging groups.
5. Publishing recommended `codes` schemes for species, breeds, vaccines,
   diagnoses, machinery, gemstones and education outside the United States.
6. Encrypting a file for one reader.
