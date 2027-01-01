# hari.wiki

The documentation site for the [`.hari` format](https://github.com/zoptiks/hari).

The specification, glossary, reference, schemas and example files come from
[zoptiks/hari](https://github.com/zoptiks/hari) each time the site is built.
Change them there. The guides, home page and file opener live here.

```sh
pnpm install
pnpm dev        # copies the specification, then http://localhost:4321
pnpm test       # the file reader and the code samples in the guides
pnpm typecheck
pnpm build && pnpm run links
```

To build from a local copy of the specification, set `HARI_SPEC_DIR` to it.

| Path                | Holds                                                         |
| ------------------- | ------------------------------------------------------------- |
| `src/content/docs/` | The guides                                                    |
| `src/reader/`       | A reader for `.hari` files, written from the specification    |
| `examples/`         | The code printed in the guides, which the tests run           |
| `scripts/sync.ts`   | Turns the specification into pages                            |

The site is published from `main` by GitHub Actions, and again each morning to
pick up changes to the specification.

## Licence

[Apache 2.0](LICENSE)
