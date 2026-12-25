# Plan for the corpora

Written 2026-12-22, and widened on 2026-12-24 from health and quantified self to any subject.

## What they are for

Open schemas and data that anyone can use: people who keep notes in Obsidian or an app like it,
developers, and communities around a subject. That takes two things:

- **Schemas** for the things people commonly keep records of, to fill in with their own.
- **Data** that is the same for everyone, such as what a nutrient, a muscle or a build tool is, with the
  **research** behind it where there is some.

They never hold anyone's own records, such as meals eaten or films watched.

## The packages, by category

The categories are broad on purpose, and [`categories.json`](../categories.json) holds them. Each area
is worked on separately, so its rows can move independently of the others.

### Quantified self

The goal here is a quantified self app, with open schemas and data under it that quantified self
communities and other tracking apps can use too. Two plans in osdlc/osdlc cover most of it. They still
hold, and this page does not repeat them:

- [The food corpus plan](https://github.com/osdlc/osdlc/blob/main/docs/planning/food-corpus.md)
  (osdlc tasks 89 to 96)
- [The fitness corpora plan](https://github.com/osdlc/osdlc/blob/main/docs/planning/fitness-corpora.md)
  (osdlc tasks 97 to 102)

Where this page and those plans differ, on place, order or status, this page is right.
[What to track, in order](../tracking/plan.md) ranks what people track, and what each thing needs.

| Area | Package | Kind | Holds | Source and license | State |
| --- | --- | --- | --- | --- | --- |
| Tracking | [`tracking/profile`](../tracking/profile/) | Schema with a small example | The types that work for anything: daily notes, habits, and measures, which say what a property means | Ours | Built |
| Health | [`health/profile`](../health/profile/) | Schema with a small example | Types for sleep, mood and body measurements | Ours | Built |
| Health | [`health/measures`](../health/measures/) | Data | 115 measures, such as vitals, body measures and lab tests, with their units, and 8 panels that group them | US public domain pages for units. Our own slugs as ids. No LOINC codes yet, since they come with license terms | Built |
| Fitness | [`fitness/muscles`](../fitness/muscles/), with [`fitness/evidence`](../fitness/evidence/) | Data, with research | Muscles, muscle groups and body regions, with ids in the standard anatomies | A source with a clear license for each part | Built |
| Fitness | [`fitness/vocab`](../fitness/vocab/) | Data | What a workout can measure, ways of measuring, equipment, movement patterns, activity kinds | Written here from the fitness plan. The existing lists wait for the owner | Built |
| Fitness | Exercises | Data, with research | Exercises, the muscles each one works, equipment, and how each is measured | Waits for muscles and the vocabulary | Planned |
| Food | [`food/nutrients`](../food/nutrients/) | Data | 74 nutrients, their units, Daily Values and outside ids. For 44 of them, what they do, and what too little or too much causes | USDA (CC0), FDA and NIH (public domain). Ours: MIT OR Apache-2.0 | Built |
| Food | [`food/evidence`](../food/evidence/) | Research | The 125 claims behind those 44, with the words of the page | NIH and FDA pages, public domain | Built |
| Food | `food/usda-fdc` | Data | About 8,300 USDA foods, with nutrients per 100 g and portions, and the builder that makes them | USDA FoodData Central, CC0 | Next. Its builder needs to download from fdc.nal.usda.gov |
| Food | `food/open-food-facts` | Data | A small slice of packaged foods | ODbL, share-alike, so it stays apart from every other corpus | Optional, later |

### Culture

| Area | Package | Kind | Holds | Source and license | State |
| --- | --- | --- | --- | --- | --- |
| Media | [`media/profile`](../media/profile/) | Schema with a small example | Types for what people watch, read, play and listen to | Ours | Built |

### Computing

| Area | Package | Kind | Holds | Source and license | State |
| --- | --- | --- | --- | --- | --- |
| System cleanup | [`system-cleanup/profile`](../system-cleanup/profile/) | Schema | Types for a cited record of where tools keep data on disk | Ours | Built. Not released from here |
| System cleanup | [`system-cleanup/reference`](../system-cleanup/reference/) | Research | That record, for 68 tools and apps | Quotes from the pages it names. Ours: MIT OR Apache-2.0 | Built. Not released from here |

### Other data

Nothing is planned yet. A corpus on any other subject can come at any time. It needs a folder that
follows [layout.md](layout.md), and a category only once one fits.

## How people get one

- **Copy a folder into a vault.** The vault drop is plain notes and links, with nothing to install. The
  research is a second folder, for those who want it.
- **Install the full package.** An app pins a version from npm, and reads the records with
  `@osdlc/corpus-query` or from the `export/` file that the larger corpora ship. Someone who checks
  their own notes names a schema package under `extends` and a data package under `references`.

[layout.md](layout.md) says what goes in each. Two rules hold for both:

- **By id.** Slugs match the ones Determined's catalogs already use, so an app can switch its source
  without renaming anything. A slug is never reused.
- **One direction.** `usda-fdc` names `nutrients`, and `exercises` names `muscles` and the vocabulary.
  None names a corpus above it, so each can be used without those that build on it.

## Later

- **A tool to pick and choose**: which corpora, which fields, with research or without, in one folder.
  The vault drop is the first piece of it.
- **Databases and Markdown, both ways.** An app keeps its data in a database, and people keep notes, so
  tools to go back and forth are likely. Nothing is built for that now. osdlc has a one-way step, from a
  corpus to JSON and SQLite, as its task 16, which is deferred. Until then, layout.md has rules that keep records
  easy to map to tables and back.
- **Updates.** Not decided: whether someone who copied a folder can bring it up to date, and what
  happens to notes they changed. For now, a new copy replaces the old folder.

## What changes with the move

The plans put these corpora in `packages/corpora/` in osdlc/osdlc, following its decision
[D19](https://github.com/osdlc/osdlc/blob/main/docs/planning/markdown/decisions/D19%20Profiles%20and%20corpora%20come%20to%20osdlc%20osdlc.md).
Here:

- **Folders** go by topic and then package, as `system-cleanup/` already does: `food/nutrients`, not
  `packages/corpora/food-nutrients`. The npm names stay as planned. [layout.md](layout.md) has the
  rules.
- **Tools** come from npm at a released version, not from the workspace. A corpus that needs a change
  to `corpus-schema` waits for its release.
- **Publishing** is from here too. Each package has its own version, and npm has to be told once to trust
  this repository for it. [releasing.md](releasing.md) has the steps.
- **Provenance** on npm will name this repository. No planned corpus has been published from osdlc/osdlc,
  so nothing has to be renamed.
- **The corpus standard** (osdlc task 90) is not written. Until it is, a corpus here follows the
  layout in [layout.md](layout.md).
- **In osdlc/osdlc**, D19 and the two plans still name the old place. They need a line that points
  here.
- **`system-cleanup`** is in both repositories, and the copies have started to differ. One of them
  should go.
