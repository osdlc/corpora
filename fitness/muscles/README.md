# @osdlc/corpus-muscles

The muscles of the human body and the groups that people train and log them by, each with a stable
slug. It is a
[corpus-schema](https://github.com/osdlc/osdlc/blob/main/packages/conformance/corpus-schema/SPEC.md)
corpus. A workout log, an exercise list or an app names a muscle or a group by its slug
(`gluteus-medius`, `glutes`), so entries from different places line up.

It works alone. The quotes behind it are in a separate package,
[`@osdlc/corpus-fitness-evidence`](../evidence), and nothing here needs them.

The package is not published yet.

## What is in it

| Type | Records | Holds |
| --- | --- | --- |
| [`muscles`](corpus/_schema/muscles/muscles.schema.md) | 250 | One muscle or a named part of one: names, groups, actions, where it starts and ends, nerves, outside ids |
| [`muscle-groups`](corpus/_schema/muscle-groups/muscle-groups.schema.md) | 45 | The names people train by, such as chest, lats and posterior chain, with a parent where there is one |
| [`body-regions`](corpus/_schema/body-regions/body-regions.schema.md) | 5 | Where a muscle is |
| [`joint-actions`](corpus/_schema/joint-actions/joint-actions.schema.md) | 65 | One movement, such as hip extension, and its opposite |
| [`sources`](corpus/_schema/sources/sources.schema.md) | 11 | Each book, paper or file that a value came from, with its license |

171 muscles have at least one anatomical fact. The other 79 have only names, groups and ids so far.
110 are marked `trainable`, which is our own judgment, for an app that wants a short list.

Three things to know when you use it:

- **A muscle and a group never share a slug or a title.** `trapezius` is the muscle and `traps` is
  the group, so a link is never in doubt.
- **There is no field for antagonists.** Take the `opposite` of each of a muscle's actions, and find
  the muscles that have it.
- **Parts are records too.** `anterior-deltoid` names `deltoid` in `part_of`, so a log can be as
  exact as it likes and still add up.

## Use it

**From another corpus.** Name it under `references` in the root file, and point a field at it by id.
An `id` reference needs no copy of the records:

```yaml
references:
  muscles: "@osdlc/corpus-muscles"
```

```yaml
primary_muscles:
  type: array
  items: { type: string, x-ref: muscles/muscles, x-ref-form: id }
```

**In an Obsidian vault.** `aliases` is Obsidian's own key, so typing "Glute med" finds the note.
Every title is different from every other title in the corpus, so a note can be named by its title.

**From an app.** `uberon_id`, `fma_id` and `wger_id` match a muscle to other data. `free_exercise_db`
on a group is that project's name for it.

## Sources and licenses

The records are ours, under `MIT OR Apache-2.0`. The facts in them come from:

| Source | Gives | License |
| --- | --- | --- |
| Gray's Anatomy, 20th edition, 1918 | Where muscles start and end, their nerves and most actions, in our own words with today's names | US public domain |
| Seven papers, 2008 to 2023 | Actions that Gray does not give, or that are now better known | Facts only, in our own words |
| [Uberon](https://obophenotype.github.io/uberon/), release 2026-11-05 | Uberon and FMA ids, Wikipedia addresses | CC BY 3.0 |
| wger | Its muscle numbers. Identifiers only | AGPL-3.0-or-later for the code; nothing but the numbers is used |
| Free Exercise DB | Its muscle names | Unlicense |

Please credit Uberon when you use its ids: Mungall and others, "Uberon, an integrative multi-species
anatomy ontology", Genome Biology 13, R5 (2012). No text was taken from Wikipedia.

This is reference data for logging and learning. It is not medical advice.

## What is missing

- **Facts for 79 muscles.** Nearly all are in the face, eyes, ears, jaw, tongue, throat, voice box
  and pelvic floor.
- **Anatomy ids for 38 records.** They are the 19 parts, and 19 muscles that Uberon has no human
  record for by that name, among them `brachioradialis`, `multifidus`, `rhomboid-major` and
  `rhomboid-minor`.
- **Spinal roots.** `nerves` names the nerve. It gives roots only where the source names no other.
- **Wikidata ids.** The schema has no field for them yet.
- **Some rare or variant muscles**, such as `sternalis` and `scalenus-minimus`.
- **The rear delt in reverse flies.** No source that was read states horizontal abduction for it.
- **Which way the internal oblique turns the trunk.** The sources that were read do not settle it.

### Where sources disagree

A 1918 textbook is old, and newer sources differ from it in places. The records follow Gray unless
a paper says otherwise. Uberon differs on 43 values. Many only name a bone more broadly. These are
worth a second look:

| Muscle | Here | Uberon |
| --- | --- | --- |
| `triceps-brachii` | Radial nerve | Axillary nerve |
| `pectineus` | Femoral nerve | Obturator nerve |
| `latissimus-dorsi` | No start on the scapula | Also starts at the lower corner of the scapula |
| `pectoralis-minor` | Ends on the coracoid process | Ends on the inner border of the scapula |
| `biceps-femoris` | Ends on the head of the fibula | Ends on the tibia |
| `superior-gemellus` | Branches of S1 to S3 | Obturator nerve |
| `popliteus` | Starts on the femur, ends on the tibia | The other way round |

## Check it

From the repository root: `pnpm install`, then `pnpm run validate`.
