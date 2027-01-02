# What .hari is for

> One signed, append-only file that carries verifiable history across 20 vocabularies—animals, property, legal cases, machinery, valuables, education, health, AI, and more.

Records outlive the programs that hold them. A dog has three vets and two
owners. A house has six. A CNC mill changes factories. A student graduates and
their university retires its portal. At every handover, most records are lost,
locked in a vendor database, or arrive as a PDF that nobody can check.

A `.hari` file carries the record itself. It holds facts, one by one, and each
says who stands behind it.

## What you get

- **You can read it.** It is plain JSON. Any text editor opens it, and so does
  any program.
- **Nobody can change it quietly.** Each fact is signed with Ed25519 over
  canonical JSON (RFC 8785) and DSSEv1. Alter one letter and its signature
  stops matching.
- **It says how far to trust each fact.** A guess at a birthday and a
  laboratory's DNA result can sit in the same record without looking alike.
- **You can share part of it.** Leave facts out, and the rest still checks out.
  The copy says how many are missing, and optional checkpoints catch silent
  omissions.
- **It belongs to no company.** There is no account, no server, and no shared
  ledger. The file is enough.

## What it holds

One reader opens all **20 vocabularies** (**165 kinds of fact**): `core`, three
`draft` domains, and sixteen `proposal` domains.

| Domain group | Vocabularies | Examples of what they record |
| --- | --- | --- |
| **Core** (`draft`) | [`core`](https://hari.wiki/reference/#core) | Genesis, identifiers, measurements, parties, links, endorsements, retractions, completeness checkpoints |
| **Assets & objects** | [`animal`](https://hari.wiki/reference/#animals), [`property`](https://hari.wiki/reference/#property), [`machinery`](https://hari.wiki/reference/#machinery), [`valuable`](https://hari.wiki/reference/#valuables), [`infrastructure`](https://hari.wiki/reference/#infrastructure), [`hardware`](https://hari.wiki/reference/#hardware), [`supply`](https://hari.wiki/reference/#supply-chain) | Identity, health, permits, inspections, service & calibration, provenance, load ratings, SBOMs, lab assays, recalls |
| **People & credentials** | [`education`](https://hari.wiki/reference/#education), [`health`](https://hari.wiki/reference/#health), [`logbook`](https://hari.wiki/reference/#logbooks) | Degrees, board exams, licenses, allergies, immunizations, lab observations, flight & operator hours |
| **Knowledge, art & AI** | [`research`](https://hari.wiki/reference/#research), [`curriculum`](https://hari.wiki/reference/#curriculum), [`creative`](https://hari.wiki/reference/#creative-works), [`ai`](https://hari.wiki/reference/#ai-models), [`media`](https://hari.wiki/reference/#media) | Pre-registrations, replications, accredited syllabi, art editions & rights, model cards, red-team evals, capture forensics |
| **Law, orgs & environment** | [`case`](https://hari.wiki/reference/#legal-cases), [`organization`](https://hari.wiki/reference/#organizations), [`estate`](https://hari.wiki/reference/#estates), [`environment`](https://hari.wiki/reference/#environment) | Filings, evidence custody, board resolutions, SOC 2 audits, wills & probate, carbon baselines & MRV audits |

See [Vocabularies & domains](https://hari.wiki/guides/vocabularies/) for the full breakdown, or
browse [Every kind of fact](https://hari.wiki/reference/) field by field.

## What it doesn't do

A signature proves who said something, not that it is true. A `.hari` file
doesn't replace a deed, a diploma, a pedigree certificate, or a vet's own
record, and no court has to accept one.
[The specification](https://hari.wiki/spec/#what-a-signature-does-not-prove) says more.

> **This is a draft:**
>
> Version 0.1 can still change in ways that break older files. Try it, and
> [tell us what's wrong](https://github.com/zoptiks/hari/issues), but don't keep
> your only copy of anything in it yet.
## Where to go next

- [Use cases & comparisons](https://hari.wiki/guides/use-cases/) for real-world deployments and how `.hari` compares to PDFs, SaaS, blockchains, and VCs.
- [Create a file](https://hari.wiki/create/) to generate an Ed25519 key and sign a `.hari.zip` right in your browser.
- [Open a file](https://hari.wiki/open/) and explore all 25 example records (165/165 kinds) in your browser.
- [How a .hari file works](https://hari.wiki/guides/architecture/) for the envelope, signing, and `.hari.zip` format.
- [Make your first record](https://hari.wiki/guides/make/) with a short script.
- [Read one in your app](https://hari.wiki/guides/read/), in JavaScript or Python.
