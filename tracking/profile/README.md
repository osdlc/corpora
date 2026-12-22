# @osdlc/corpus-profile-tracking

Record types for what people track about their own days: daily notes, measures, habits, sleep, moods
and body measurements. They are for quantified self communities, for people who track in Obsidian or
an app like it, and for the developers of tracking apps.

The profile holds types and no records. Your records stay in your own vault.

## The types

| Folder | Holds |
| --- | --- |
| [`days`](corpus/_schema/days/days.schema.md) | Your daily note. What you track once a day is a property of it. |
| [`measures`](corpus/_schema/measures/measures.schema.md) | What a property means: its unit, its scale, how to add it up. One note for each thing you track. |
| [`habits`](corpus/_schema/habits/habits.schema.md) | Something you want to do often, or to stop doing. |
| [`sleep-sessions`](corpus/_schema/sleep-sessions/sleep-sessions.schema.md) | One night or one nap, with more detail than a daily note. |
| [`moods`](corpus/_schema/moods/moods.schema.md) | How you felt, at a moment or over a day. |
| [`body-measurements`](corpus/_schema/body-measurements/body-measurements.schema.md) | A weigh-in, or a round with the tape measure. |

Start with `days` alone. The others are there for when a daily note is not enough.

## Start in Obsidian

Nothing to install:

1. Download this repository (**Code**, then **Download ZIP**) and copy the folder
   `tracking/profile/starter` into your vault. Call it `Tracking`, or anything you like.
2. Open [`Start here`](starter/Start%20here.md) in it.

It holds a blank note for each type, a few filled-in ones, and `Tracking.base` with tables for Obsidian
Bases. Everything in the examples is invented.

## Check your notes

This part is optional, and needs [Node.js](https://nodejs.org). It finds a mistyped date, or a weight
written as text. The starter has the root file it needs. In a folder of your own, put a root file such as
`my-tracking.corpus-schema.md`:

```yaml
---
corpus-schema: 0
level: 2
extends:
  tracking: "@osdlc/corpus-profile-tracking"
uses: tracking/*
---
```

The package is not on npm yet. Until it is, copy its `corpus/` folder to sit beside your notes and name it
by path, as the starter does: `tracking: ../corpus`. Then, in the folder of notes, run
`npx @osdlc/corpus-schema validate .`

Notes in `days/`, `habits/` and the rest are then checked against the types. To keep a folder name
you already have, such as `Journal/`, leave that type out of `uses` and give the folder a type of its
own, in `_schema/Journal/Journal.schema.md`:

```yaml
---
x-extends: tracking/days
---
```

## How the types work

- **Nothing is required.** A note with no properties passes, and so does a template with every
  property still blank.
- **Your own properties are welcome.** The types are open.
- **One name, one meaning.** Obsidian gives a property one type across the whole vault. So `mood`,
  `weight` or `sleep_duration` follows the same rule in every type here.
- **A unit is said once.** `weight` is in kg, unless your vault has a measure for it that says `lb`.
- **Blank is not no.** An unticked checkbox says that it did not happen. A blank one says that nobody
  recorded it.

## How an app reads it

To find what a property means, look in this order:

1. The vault's own `measures` record whose `property` is that name, or whose file name is.
2. The unit or scale that the type's description states.

A mood on a different scale maps onto Apple's valence, -1 to 1, by its place between the measure's
`min` and `max`, or by its place in `values`.

## Limits

- The validator reads wikilinks in a note's text by path. A bare one, such as `[[Sam]]`, is a
  warning when one note matches and an error when none does. Daily notes are full of both, so expect
  reports about links as well as about properties.
- An app has to do the unit lookup. A schema cannot check that 154 is pounds.

## License

`MIT OR Apache-2.0`, at your option. See [LICENSE-MIT](LICENSE-MIT) and
[LICENSE-APACHE](LICENSE-APACHE).
