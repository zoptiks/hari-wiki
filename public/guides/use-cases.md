# Use cases & comparisons

> Where .hari shines—property handovers, equipment logbooks, animal records, portable credentials, AI audits, legal custody—and why choose it over PDFs, SaaS portals, blockchains, or single-claim VCs.

`.hari` is built for one recurring problem: **proving the history of something
that changes hands, outlives software vendors, and involves multiple
independent parties who do not share a database**—without a blockchain, a
central registry, or cloud lock-in.

## Where `.hari` shines

### 1. Real estate, homes & civil infrastructure (`property`, `infrastructure`)

When a home or commercial building changes hands, maintenance records, roof
warranties, permits, radon tests, and inspection findings usually vanish into
scattered PDFs or retired software accounts.

With `.hari`, contractors, inspectors, and municipalities each sign their own
facts onto one portable `house.hari.zip` that passes cleanly to the next owner.
Tenant names, rents, and commercial invoices have no place in the schema, so
the record stays portable across decades of ownership. The same model covers
bridges, elevators, boilers, dams, and fire-suppression systems whose safety
inspections must survive operator handovers.

Try the live examples: [the house](https://hari.wiki/open/?file=house),
[the mixed-use building](https://hari.wiki/open/?file=building),
[the bridge](https://hari.wiki/open/?file=infrastructure).

### 2. Equipment logbooks & luxury provenance (`machinery`, `valuable`, `creative`)

- **Aircraft, industrial machines & fleets (`machinery`):** Mechanics,
  calibration labs, and inspectors sign service history, hours, and overhauls
  directly onto the asset's record. A buyer checks the entire maintenance chain
  offline in seconds.
- **Jewelry, watches, fine art & collectibles (`valuable`, `creative`):**
  Makers, gem labs, conservators, and galleries sign provenance, editions, and
  authentication reports. Appraisals live in their own statement so a seller
  can withhold private valuation figures when sharing with a buyer.

Try the live examples: [the CNC mill](https://hari.wiki/open/?file=machine),
[the sapphire ring](https://hari.wiki/open/?file=ring), [the photograph](https://hari.wiki/open/?file=creative).

### 3. Animals, livestock & conservation (`animal`)

Breeders, pet owners, equine registries, zoos, and livestock operations move
animals across clinics, borders, and owners. Veterinarians sign vaccinations
and surgeries (Level 3 `Authoritative`), and laboratories sign DNA tests
(`animal/genetic`), parentage (`animal/parentage`), or identity
(`animal/identity`) with `method: "laboratory"` and an active
`identifierChecked` tied to an ISO microchip (Level 4 `Proven`), while custody
transfers stay intact alongside them.

Try the live examples: [the cow](https://hari.wiki/open/?file=clover),
[the Border Collie](https://hari.wiki/open/?file=dog) (demonstrates Level 4 `Proven` on
`animal/genetic`).

### 4. Portable credentials, trade logbooks & health summaries (`education`, `logbook`, `health`)

- **Degrees, licenses & professional logbooks (`education`, `logbook`):**
  Universities, examiners, flight instructors, and trade boards sign
  credentials and logged hours onto a file the person holds. Personal names
  stay isolated in [`core/party`](https://hari.wiki/reference/core/party/), and salted
  [`holderCommitment`](https://hari.wiki/guides/privacy/) prevents records from being swapped
  between people while letting the holder redact what an employer doesn't need.
- **Patient-held clinical summaries (`health`):** Patients switching hospital
  networks or traveling carry a signed summary of allergies, medications,
  immunizations, and labs—coded with SNOMED CT, LOINC, RxNorm, or ICD-11—that
  any clinician can verify offline without portal integration.

Try the live examples: [the graduate](https://hari.wiki/open/?file=learner),
[the pilot logbook](https://hari.wiki/open/?file=logbook),
[the patient summary](https://hari.wiki/open/?file=health).

### 5. AI governance, open science & journalism (`ai`, `research`, `media`)

- **AI model accountability (`ai`):** Model developers sign model cards and
  training lineage, while independent red-teamers, safety evaluators, and
  regulators append evaluations and incident reports without overwriting
  earlier claims.
- **Scientific studies & journalism (`research`, `media`):** Researchers chain
  pre-registrations, ethics approvals, peer reviews, replications, and
  retractions into one tamper-evident record; newsrooms sign capture hashes and
  forensic checks while withholding confidential sources cleanly.

Try the live examples: [the AI model](https://hari.wiki/open/?file=ai),
[the study](https://hari.wiki/open/?file=research), [the news capture](https://hari.wiki/open/?file=media).

### 6. Legal custody, supply chains, carbon MRV & estates (`case`, `supply`, `environment`, `hardware`, `organization`, `estate`)

- **Chain of custody (`case`, `hardware`, `supply`):** Cryptographically signed
  handoffs for digital and physical evidence (supporting hash certification
  such as US FRE 902(14)), HSM/voting hardware firmware and SBOM digests, and
  supply-chain lot origin, lab assays, and recalls.
- **Environmental MRV (`environment`):** Independent auditors sign baselines,
  field verifications, reversals, and credit retirements—making retroactive
  edits or silent omissions visible.
- **Minute books & estates (`organization`, `estate`):** Board resolutions,
  compliance audits, and trust archives that link out to property or valuable
  `.hari` files via [`core/link`](https://hari.wiki/reference/core/link/) and let each
  beneficiary receive only what applies to them.

Try the live examples: [the case](https://hari.wiki/open/?file=case),
[the coffee lot](https://hari.wiki/open/?file=supply),
[the forest project](https://hari.wiki/open/?file=environment),
[the HSM](https://hari.wiki/open/?file=hardware), [the estate](https://hari.wiki/open/?file=estate).

---

## Legal evidence & regulated compliance

> **What a .hari file does—and does not—prove legally:**
>
> A `.hari` file proves **integrity and who signed what**, supporting hash
> authentication—it does **not** force any court to admit the record or prove
> that a signed statement is truthful. Hearsay, relevance, privilege, and a
> qualified person's written certification (plus advance notice under US FRE
> 902(11)/(12)) still apply. Production legal and compliance workflows require
> hardware-backed signing keys (HSM/KMS) and verified third-party timestamps
> rather than ephemeral keys, and should wait for `v1.0` (`stable`) before
> relying on `.hari` as a sole legal archive. See
> [How it is run](https://hari.wiki/governance/#what-not-to-claim).
Because every statement is signed independently, hashed canonically, and
append-only, `.hari` provides cryptographic building blocks useful in
high-stakes litigation and regulated compliance workflows.

### Federal litigation & US FRE 902(14)

Under [Federal Rule of Evidence 902(14)](https://www.govinfo.gov/content/pkg/USCODE-2023-title28/html/USCODE-2023-title28-app-federalru-dup2-rule902.htm),
electronic data copied from a device, storage medium, or file can be
self-authenticated without live technical testimony when a qualified person
certifies the extraction process in compliance with FRE 902(11)/(12)
(including reasonable advance written notice to opposing parties) and verifies
that the copy's cryptographic hash matches the original.

- **Exhibit integrity (`attachments/<sha256>`):** Every photo, email export,
  log bundle, or PDF packed inside a `.hari.zip` is content-addressed by its
  SHA-256 digest inside a signed statement.
- **Chain of custody & court filings (`case/evidence`, `case/custody`, `case/check`, `case/filing`):**
  Courts sign filings, hearings, and outcomes (`court` role, Level 3);
  custodians, examiners, and parties sign evidence intake, handoffs, and hash
  checks (deliberately capped at Level 2 so no role overrides judicial review).
- **Third-party timestamps (`signatures[].timestamp`):** The format reserves a
  `timestamp` field (`rfc3161` or `rekor`) whose message imprint is the SHA-256
  of the Ed25519 signature bytes. *(Note: v0.1 reference readers do not yet
  verify timestamp proofs cryptographically and fail closed on unverified
  timestamps; see [Keys, rotation & checkpoints](https://hari.wiki/guides/keys-and-lifecycle/).)*
- **Omission checks (`core/checkpoint`):** When a signer's checkpoint is
  present in a copy, readers verify statement counts and `digestsHash` against
  present and `withheld` statements so missing statements or fabricated
  withheld hashes are flagged. Dropping the checkpoint itself removes that
  check unless the recipient knows the expected sequence.
- **Privilege & protective-order redaction (`withheld`, `confidential`):**
  Privileged facts can be withheld from a produced copy without breaking
  signatures on the remaining record, while transparently recording how many
  statements were withheld. See [Share part of a record](https://hari.wiki/guides/share/).

### Regulated compliance & long-term audit trails

Alongside organizational controls and validated procedures, `.hari` offers
cryptographic primitives useful in regulated fields—pharma and testing labs
(such as FDA 21 CFR Part 11 and ISO 17025 workflows), AI governance,
healthcare, aviation and industrial safety, SOC 2 controls, hardware supply
chains, and carbon MRV:

- **Never-overwrite history:** Corrections require a
  [`core/retraction`](https://hari.wiki/reference/core/retraction/) and a new signed statement,
  leaving both the original claim and the correction visible to auditors.
- **Independent multi-party sign-off:** Operators, QA reviewers, accredited
  laboratories, and external auditors each sign with their own keys. A reader
  only grants Trust Level 3 (`Authoritative`) when a key carries a qualified
  role in the verifier's own trust policy.
- **Decades-long offline archival:** Plain JSON + ZIP + Ed25519 + SHA-256
  remains independently verifiable across 7-to-50-year retention windows with
  zero SaaS vendor dependency.

---

## Why `.hari` instead of alternatives?

| Alternative | Where `.hari` wins |
| --- | --- |
| **PDFs & folders** | Tamper-evident, machine-readable, multi-party signed, and validated against strict JSON Schemas instead of static documents anyone can edit. |
| **SaaS portals (Carfax, EHRs, vertical registries)** | Verifies offline forever with `$0` hosting or lock-in. Records outlive vendors, and the holder controls selective redaction. |
| **Blockchains & NFTs** | Zero gas fees, zero public PII leakage, and private by default—plain `.hari` JSON or `.hari.zip` files you can email, back up, or store on a drive. |
| **Single-claim Verifiable Credentials (W3C VCs)** | VCs model one isolated credential at a time. `.hari` models an entire **longitudinal, multi-issuer history** with retractions, disputes, completeness checkpoints, and hashed attachments in one file. |

## Try it yourself

- [Create & sign a record](https://hari.wiki/create/) in your browser across any of the 19 domain vocabularies.
- [Open a file](https://hari.wiki/open/) to inspect all 25 signed examples covering all 165 kinds.
- [How a .hari file works](https://hari.wiki/guides/architecture/) to see the cryptographic format underneath.
