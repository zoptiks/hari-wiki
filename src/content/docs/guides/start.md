---
title: What .hari is for
description: One file that carries the history of an animal, a property or a legal case from one owner or program to the next.
---

Records outlive the programs that hold them. A dog has three vets and two
owners. A house has six. Each keeps its own notes, and at every handover most
of them are lost, or arrive as a PDF that nobody can check.

A `.hari` file carries the record itself. It holds facts, one by one, and each
says who stands behind it.

## What you get

- **You can read it.** It is plain JSON. Any text editor opens it, and so does
  any program.
- **Nobody can change it quietly.** Each fact is signed. Alter one letter and
  its signature stops matching.
- **It says how far to trust each fact.** A guess at a birthday and a
  laboratory's DNA result can sit in the same record without looking alike.
- **You can share part of it.** Leave facts out, and the rest still checks out.
  The copy says how many are missing.
- **It belongs to no company.** There is no account, no server and no shared
  ledger. The file is enough.

## What it holds

| A record about   | Can hold                                                     |
| ---------------- | ------------------------------------------------------------ |
| An animal        | Identity, parents, health, genetics, care, who keeps it      |
| A property       | Repairs, permits, inspections, disclosures, changes of owner |
| A legal case     | Filings, hearings, evidence and who has handled it           |

[Every kind of fact](/reference/) lists all of them, field by field.

## What it doesn't do

A signature proves who said something, not that it is true. A `.hari` file
doesn't replace a deed, a pedigree certificate or a vet's own record, and no
court has to accept one. [The specification](/spec/#what-a-signature-does-not-prove)
says more.

:::caution[This is a draft]
Version 0.1 can still change in ways that break older files. Try it, and
[tell us what's wrong](https://github.com/zoptiks/hari/issues), but don't keep
your only copy of anything in it yet.
:::

## Where to go next

- [Open a file](/open/) and look around.
- [Make your first record](/guides/make/) with a short script.
- [Read one in your app](/guides/read/), in JavaScript or Python.
