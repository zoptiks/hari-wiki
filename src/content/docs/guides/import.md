---
title: Take a record in
description: Import a .hari file into an app that may already have the same record.
---

Two files with the same `id` are the same record, whoever sent them and however
the JSON is laid out. That makes importing simple.

1. **Check it first.** Verify the signatures and work out the levels. Show
   people what they are about to take in.
2. **Look for the `id`.** If you don't have it, save the record as it is.
3. **If you do, put the two together.** Keep every statement from both, matched
   by fingerprint, and every signature on each.
4. **Clear what has arrived.** Remove a fingerprint from `withheld` once you
   have that statement.

Importing the same file twice then changes nothing.

## Keep the original

Save the statements as you received them, next to whatever your own tables need.
If you rebuild a statement from your database and a field comes out differently,
its signature is gone. A field you don't understand is still part of what was
signed.

## Don't match on a name

Two records can share a name, and even a microchip number: chips get misread,
moved and copied. Offer a match to a person, and don't join the two yourself.
Version 0.1 has no way to merge two records about the same animal or house.

## From systems that can't sign

`signatures` may be empty, so a spreadsheet or an old database can still export
`.hari`. Its facts read as level 0. When someone takes responsibility for them,
they sign their own statements with the method `imported`.
