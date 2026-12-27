# The site

One site for everything in this repository: an index of every schema, corpus and research package,
and pages to browse each one. It is built with
[`@osdlc/corpus-site`](https://github.com/osdlc/osdlc/tree/main/packages/ts/corpus-site) and served by
GitHub Pages at <https://osdlc.github.io/corpora/>.

| Address | Shows |
| --- | --- |
| `/corpora/` | The index, by category and topic. `?kind=schema`, `data` or `research` shows one kind |
| `/corpora/food/nutrients/` | One corpus: its types, records, filters and search, from corpus-site |
| `/corpora/food/nutrients/schema/nutrients/` | The fields of one type: what each means and may hold |

A package of schemas holds no records, so its pages show the types first and then the notes in its
`starter/`.

## Adding a corpus

There is nothing to add here. The build finds every `<topic>/<name>/package.json` with a `corpus` field.
The address is the folder, so two corpora can use the same names for their notes.

- **Its category** comes from [`categories.json`](../categories.json), by its topic. A topic that is not
  listed there shows under Other, at the end.
- **Its kind** comes from the corpus: every type abstract is a schema package, a `statements` type is
  research, and anything else is data.
- **Its title and text** are the heading and the text of the root file, `<name>.corpus-schema.md`.
- **Its links to other corpora here** go to their pages on this site. A `research` address on a record
  opens the claims about that record.

## Working on it

This folder has a lockfile of its own, so checking a corpus does not install Astro. Both installs are
needed, since a corpus finds the one it builds on through the root's.

```sh
pnpm install                          # at the root
cd site
pnpm install
pnpm run build                        # every corpus into dist/, then checks every link
pnpm run preview                      # looks at dist/ as Pages serves it
CORPUS=food/nutrients pnpm run dev    # one corpus, or the index with no CORPUS
```

After a change to a schema or a root file, delete `.generated/` before `dev`.

`.github/workflows/site.yml` builds the site on each pull request, and validates every
corpus there too. It publishes the site from `main`.

## How it is put together

corpus-site publishes one corpus for each Astro project, so `scripts/build.mjs` runs one build for the
index and one for each corpus. Two things here would fit better in corpus-site: more than one corpus in
a site, and the pages that list a type's fields. When it has them, most of `lib/` and `src/` can go.
