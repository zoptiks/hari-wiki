---
title: Who to trust
description: How a reader decides what each fact is worth, and why the file can't decide for it.
---

Anyone can make a key and sign that their horse won the Derby. The signature
will be perfect. So a reader needs one thing the file can't give it: a list of
the keys it knows, and who holds them.

## Your list

Each entry says who a key belongs to, and what you accept them as.

```json
{
  "example-vet": {
    "publicKey": "VVKk2AxuJ1dd7S/nLPaJw2xgaiqjOlUmNvGfV0x/A3I=",
    "party": "example-vet",
    "roles": ["vet"]
  }
}
```

The roles are `vet`, `registry`, `laboratory`, `authority`, `inspector`,
`surveyor` and `court`. If a file claims that its signer is a vet, ignore it.

Get keys from their owners some other way than the file: in person, from their
website, or from a registry you already trust. There is no central list of keys
yet.

## From a signature to a level

Say a record names a dog's father.

| What has happened                                         | Level            |
| --------------------------------------------------------- | ---------------- |
| You know none of the keys that signed it                  | 0, Unverified    |
| The breeder signed it                                     | 1, Claimed       |
| The father's owner agrees                                 | 2, Confirmed     |
| A breed registry signs or agrees                          | 3, Authoritative |
| A laboratory proves it, on a sample tied to the microchip | 4, Proven        |

A level belongs to one fact, not to the whole record. It is worked out again by
each reader, so yours may differ from someone else's.

## When people disagree

Anyone can add a statement that disputes another. The first one stays where it
is, and a reader has to show both. Only the party that made a statement can
take it back.

In [the example house](/open/?file=house), the owner says that it has never
flooded. The inspector disputes that.

[The specification](/spec/#trust-levels) says which role counts for which fact.
