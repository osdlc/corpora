# Architecture

An overview at two levels: how a corpus works, and how this repository checks, publishes and releases
the corpora in it. The details are in [layout.md](layout.md), [releasing.md](releasing.md) and
[the site's README](../site/README.md).

In short:

- A **corpus** is a folder of Markdown notes with a schema for each type of note. It needs no database
  and no code.
- Each corpus is an **npm package** of its own, with its own version.
- Every merge to `main` rebuilds **one site** for all of them, <https://osdlc.github.io/corpora/>. It is
  made with our own site library, [`@osdlc/corpus-site`](https://github.com/osdlc/osdlc/tree/main/packages/ts/corpus-site).
- The **format and the tools** come from [osdlc/osdlc](https://github.com/osdlc/osdlc), as npm packages.
  This repository holds the content, and little code.

## Level 1: how the corpora work

### One corpus

```text
food/nutrients/                             the npm package
  package.json                              "corpus": "corpus" says where the corpus is
  corpus/
    food-nutrients.corpus-schema.md         the root file: marks the folder as a corpus, and names the
                                            other corpora it builds on
    _schema/nutrients/nutrients.schema.md   a type: the fields a note has, as JSON Schema
    nutrients/iron.md                       a record: one note of that type
```

A **record** is a Markdown file. Its frontmatter is the data, and its text explains it. Its file name is
its **id**, which never changes:

```markdown
---
title: Iron
category: mineral
unit: mg
daily_value: 18
---

# Iron

Measured in milligrams.
```

(Shortened. The [real one](../food/nutrients/corpus/nutrients/iron.md) has more fields.) `category` holds
the id of another record, and the schema says which type it must be. So the notes can be read as they
are, checked by a tool, and loaded into an app as tables.

The format is [corpus-schema](https://github.com/osdlc/osdlc/blob/main/packages/conformance/corpus-schema/SPEC.md).

### Three kinds, and how they connect

| Kind | Holds | Example |
| --- | --- | --- |
| **Schema** | Types only. People write the records, in their own vault or app | [`media/profile`](../media/profile/) |
| **Data** | Records that are the same for everyone | [`food/nutrients`](../food/nutrients/) |
| **Research** | The claims behind the facts, each with the words of its source | [`food/evidence`](../food/evidence/) |

A corpus names another by its npm package, in its root file:

- **`extends`** takes the other's types and builds on them. `health/measures` builds its measures on the
  one in `tracking/profile`.
- **`references`** points at the other's records. `food/evidence` points at the nutrients.

```mermaid
flowchart LR
  claims["claims profile<br/>(from osdlc/osdlc)"]
  tracking["tracking/profile<br/>schema"]
  measures["health/measures<br/>data"]
  vocab["fitness/vocab<br/>data"]
  nutrients["food/nutrients<br/>data"]
  foodev["food/evidence<br/>research"]
  measures -- extends --> tracking
  vocab -- extends --> tracking
  foodev -- extends --> claims
  foodev -- references --> nutrients
```

The arrows go one way. Data never needs its research, so anyone can take the data alone. It gives only
the web address of the research behind a record.

### Categories, topics and packages

| Level | Example | Where it is set | Can it change later? |
| --- | --- | --- | --- |
| **Category** | Quantified self | [`categories.json`](../categories.json) | Yes, at any time. It is only a heading in the README and on the site |
| **Topic** | `food` | The top folder | With care. It is in the site's addresses and in the links between corpora |
| **Package** | `food/nutrients`, `@osdlc/corpus-food-nutrients` | The second folder, and `name` in `package.json` | Not the npm name, once it is published |
| **Record** | `iron` | The file name | No. An id is for good |

A corpus can be about anything. A topic that is in no category still works everywhere, and the site shows
it under Other.

### What people get

The files in the repository are the source. Three things are made from them:

| | For | Made by |
| --- | --- | --- |
| **A vault folder** | People who keep notes. Plain notes with readable names and links | `pnpm run vault` for data and research. A schema package that people fill in has a `starter/` folder, written by hand |
| **The npm package** | Apps, and people who check their own notes | The release, below |
| **The site** | Anyone who wants to browse | The site build, below |

An app can read a corpus with [`@osdlc/corpus-query`](https://github.com/osdlc/osdlc/tree/main/packages/ts/corpus-query),
which finds and filters records, or parse the files itself.

## Level 2: how the system works

```mermaid
flowchart TD
  pr["Pull request"] --> check["validate.yml<br/>every corpus, strictly"]
  pr --> trial["site.yml<br/>builds the site, publishes nothing"]
  check --> merge["Merge to main"]
  trial --> merge
  merge --> site["site.yml<br/>builds the site"] --> pages["GitHub Pages"]
  merge --> publish["packages-publish.yml<br/>checks again, then releases"]
  publish -- "a version is not on npm yet" --> npm["npm, a git tag<br/>and a GitHub release"]
  publish -- "changesets are waiting" --> version["Version Packages<br/>pull request"]
  version -- "merged when you want a release" --> merge
```

### Which part does what

| Part | Does | Lives in |
| --- | --- | --- |
| [`@osdlc/corpus-schema`](https://github.com/osdlc/osdlc/tree/main/packages/ts/corpus-schema) | Reads a corpus and checks it against its schemas | osdlc/osdlc, from npm |
| [`@osdlc/corpus-site`](https://github.com/osdlc/osdlc/tree/main/packages/ts/corpus-site) | Turns one corpus into a static site, on [Astro](https://astro.build) and Vue | osdlc/osdlc, from npm |
| [`@osdlc/corpus-profile-claims`](https://github.com/osdlc/osdlc/tree/main/packages/profiles/claims) | The types that research is built on | osdlc/osdlc, from npm |
| [Changesets](https://github.com/changesets/changesets) | Works out versions and changelogs | npm |
| `ts-packages-release.yml` | The release job | osdlc/osdlc, called at a pinned commit |
| [`scripts/`](../scripts/) | Finds the packages, runs the check, makes the vault folders | Here |
| [`site/`](../site/) | The index of all corpora, the pages that list a type's fields, and the build that joins the parts | Here |

### Nothing is registered

Every `<topic>/<name>/` with a `package.json` that has a `corpus` field is found by its folder. The
workspace, the check, the vault folders, the site and the release all work that way, so a new corpus
changes none of them. Two things are kept by hand: the rows in the root README, and the topic's category.

npm is the exception. Each new package needs one first publish by an owner, which also tells npm to trust
this repository. [releasing.md](releasing.md#adding-a-package) has the command, which does this for every
new package at once.

### Checking

`pnpm run validate` runs on every pull request and again before a release. It:

1. checks every corpus and every `starter/` with `corpus-schema validate --strict`, where a warning fails
   too,
2. runs the tests of the scripts,
3. makes the vault folders of the data and research packages that are not private, and fails on a broken link.

### Publishing the site

corpus-site publishes one corpus for each Astro project, so
[`site/scripts/build.mjs`](../site/scripts/build.mjs):

1. finds the packages and reads each one's kind, types and fields into one catalog,
2. builds the index at `/corpora/`, grouped by category and topic,
3. runs corpus-site once for each corpus, into `/corpora/<topic>/<name>/`,
4. checks every link between the pages.

On `main`, `site.yml` then hands the result to GitHub Pages. The site is static files, with no server
behind it. `site/` has a lockfile of its own, so checking a corpus does not install Astro.

### Releasing a package

1. A pull request that changes a released package adds a **changeset**: a small file that says which
   package, how big the change is, and what to tell people.
2. After the merge, the release job gathers the waiting changesets into one pull request, **Version
   Packages**.
3. Merging that one publishes the new versions to npm, and tags each one with its own GitHub release.

There is no npm password or token in the repository: npm trusts this workflow by name. A package marked
`"private": true` is checked and is on the site, and is never published to npm.
