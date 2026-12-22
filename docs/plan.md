# Plan for the health and knowledge corpora

Written 2026-12-22. It moves two plans to this repository and adds schemas that people fill in
themselves. The plans still hold, and this page does not repeat them:

- [The food corpus plan](https://github.com/osdlc/osdlc/blob/main/docs/planning/food-corpus.md)
  (osdlc tasks 89 to 96)
- [The fitness corpora plan](https://github.com/osdlc/osdlc/blob/main/docs/planning/fitness-corpora.md)
  (osdlc tasks 97 to 102)

Where this page and those plans differ, on place, order or status, this page is right.

## What they are for

Two things, for quantified self communities, for people who keep notes in Obsidian or an app like it,
and for tracking apps such as Determined's:

- **Schemas** for the things people commonly track, to fill in with their own records.
- **Data** that is the same for everyone, such as what a nutrient, a food, a muscle or an exercise
  is, with the **research** behind it where there is some.

They never hold anyone's own records, such as meals eaten or workouts done.

## The packages, in order

Each area is worked on separately, so its rows can move independently of the others.

| Area | Package | Kind | Holds | Source and license | State |
| --- | --- | --- | --- | --- | --- |
| Food | [`food/nutrients`](../food/nutrients/) | Data | 74 nutrients, their units, Daily Values and outside ids | USDA (CC0) and FDA (public domain). Ours: MIT OR Apache-2.0 | Built, not published |
| Food | `food/usda-fdc` | Data | About 8,300 USDA foods, with nutrients per 100 g and portions, and the builder that makes them | USDA FoodData Central, CC0 | Next. Its builder needs to download from fdc.nal.usda.gov |
| Food | `food/open-food-facts` | Data | A small slice of packaged foods | ODbL, share-alike, so it stays apart from every other corpus | Optional, later |
| Tracking | Common tracking types | Schemas | Types for what people track, such as sleep, weight, mood, meals and workouts | Ours | Started |
| Media | Movies and other media | Schemas | Types for what people watch, read, play and listen to | Ours | Started |
| Fitness | Muscles | Data | Muscles, muscle groups and body regions, with ids in the standard anatomies | A source with a clear license for each part | Started |
| Fitness | Fitness vocabulary | Data | What a workout can measure, ways of measuring, equipment, movement patterns, activity kinds | Written here from the fitness plan. The existing lists wait for the owner | Planned |
| Fitness | Exercises | Data | Exercises, the muscles each one works, equipment, and how each is measured | Waits for muscles and the vocabulary | Planned |
| Fitness | Fitness evidence | Research | The published claim behind each fact in the three above | Quotes from published pages. The owner decides whether quotes ship | Planned |
| Health | Health measures | Data | Lab tests, vitals and body measures, their units, and the panels that group them | LOINC codes as ids. LOINC's terms are still to be read | No plan yet |

## How an app or a vault uses one

- **In a vault.** The root file of your own corpus names a schema package under `extends` and a data
  package under `references`. Your notes are then checked against the types, and can name the records.
- **From npm.** A corpus is a package. An app pins a version, and reads the records with
  `@osdlc/corpus-query` or from the `export/` file that the larger corpora ship.
- **By id.** Slugs match the ones Determined's catalogs already use, so an app can switch its source
  without renaming anything. A slug is never reused.
- **One direction.** `usda-fdc` names `nutrients`, and `exercises` names `muscles` and `vocab`. None
  names a corpus above it, so each can be used without those that build on it.

## What changes with the move

The plans put these corpora in `packages/corpora/` in osdlc/osdlc, following its decision
[D19](https://github.com/osdlc/osdlc/blob/main/docs/planning/markdown/decisions/D19%20Profiles%20and%20corpora%20come%20to%20osdlc%20osdlc.md).
Here:

- **Folders** go by topic and then package, as `system-cleanup/` already does: `food/nutrients`, not
  `packages/corpora/food-nutrients`. The npm names stay as planned. [layout.md](layout.md) has the
  rules.
- **Tools** come from npm at a released version, not from the workspace. A corpus that needs a change
  to `corpus-schema` waits for its release.
- **Publishing** is not set up here. Before the first release, this repository needs a publish
  workflow and npm has to be told to trust it for each package.
- **Provenance** on npm will name this repository. No planned corpus has been published from osdlc/osdlc,
  so nothing has to be renamed.
- **The corpus standard** (osdlc task 90) is not written. Until it is, a corpus here follows the
  layout in [layout.md](layout.md).
- **In osdlc/osdlc**, D19 and the two plans still name the old place. They need a line that points
  here.
- **`system-cleanup`** is in both repositories, and the copies have started to differ. One of them
  should go.
