# How `.hari` is run

Zoptiks LLC maintains this draft. It is meant to move to a neutral group once
others build on it.

## What it takes to say "supports `.hari`"

A **reader** must:

1. Check every signature over the canonical form of the statement as
   received, unknown fields included, and refuse a repeated key.
2. Check that the record id is the digest of the first statement, and that
   every other statement is about that id.
3. Work out trust levels from its own trust policy, and never accept a level
   or a role from the file.
4. Show disputed and retracted facts as such, and say when statements were
   withheld.
5. Skip a kind it doesn't know and say so, rather than guess or fail.
6. Enforce limits on file count and unpacked size, and never write a path
   taken from the ZIP.
7. Give the published answers for every test vector.

A **writer** must:

1. Put a fresh random nonce in every statement.
2. Never edit a signed statement: correct it with a retraction and a new one.
3. Keep names out of every kind except `core/party`.
4. Withhold everything that refers to a withheld statement, and leave out
   attachments that only withheld statements name.
5. Write a `.hari` as plain JSON, and never put an attachment inside it.

A **converter** must list what it could not carry across.

## How the format changes

- Each kind has its own version in its address, such as
  `…/animal/health/v0.1`. One kind can change without touching the rest.
- A published version never changes meaning. New optional fields need a new
  minor version; removed or redefined ones need a new major version.
- Readers keep reading every version that was ever published at v1 or later.
  Records last as long as the animal or the house does.
- Until v1, anything may change and no one should rely on a file lasting.
- Each vocabulary carries a maturity stage in `vocabularies.json`:
  - **`proposal`**: open for review and prototyping; may change or be removed without notice.
  - **`draft`**: backed by active design and test vectors, still pre-v1.
  - **`stable`**: published at v1 or later; readers keep reading every published version.
- Moving a vocabulary out of `proposal` requires a real app using it, two people from that field who have reviewed it, and test vectors.

## What not to claim

- That a court must accept a `.hari` file. US Federal Rule of Evidence
  902(14) lets a qualified person certify a copy by its hash, which the format
  supports. That shows the copy is authentic. Hearsay, relevance and the other
  rules still apply.
- That it replaces a deed, a pedigree certificate, a studbook, a vet's
  record, an airworthiness certificate, a gem report, a registrar's
  transcript, an official clinical EHR, a customs declaration or a statutory
  engineering certificate. It carries copies, and who said what about them.
- That it is an "ISO" or "W3C standard", until it is one.

## Source

[Federal Rule of Evidence 902](https://www.govinfo.gov/content/pkg/USCODE-2023-title28/html/USCODE-2023-title28-app-federalru-dup2-rule902.htm)
