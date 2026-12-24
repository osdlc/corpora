# @osdlc/corpus-profile-health

Record types for the notes people keep about their own body and mind: sleep, moods and body
measurements. It is a schema package with a small example. It holds types and no records, and your notes
stay in your own vault. Nothing in it is medical advice.

## The types

| Folder | Holds |
| --- | --- |
| [`sleep-sessions`](corpus/_schema/sleep-sessions/sleep-sessions.schema.md) | One night or one nap, with more detail than a daily note. |
| [`moods`](corpus/_schema/moods/moods.schema.md) | How you felt, at a moment or over a day. |
| [`body-measurements`](corpus/_schema/body-measurements/body-measurements.schema.md) | A weigh-in, or a round with the tape measure. |

Blood pressure readings and lab results are next.

## How it fits with the others

- **[Tracking](../../tracking/profile/)** has the daily note, habits and measures. One weight, one mood and
  one night's sleep a day fit in the daily note. The types here are for more than that, and use the same
  property names. This package builds on it, for `measures`.
- **[Health measures](../measures/)** is data: what weight, waist or REM sleep is, its unit, and what Apple
  and Google call it. An app looks a property up there. You do not need it to fill in a note.

## Start in Obsidian

Nothing to install:

1. Download this repository (**Code**, then **Download ZIP**) and copy the folder `health/profile/starter`
   into your vault. Call it `Health`, or anything you like.
2. Open [`Start here`](starter/Start%20here.md) in it.

It holds a blank note for each type, a few filled-in ones, and `Health.base` with tables for Obsidian
Bases. Everything in the examples is invented.

## Units and scales

| Property | Without a measure of your own |
| --- | --- |
| `weight`, `lean_mass` | kg |
| `height`, `waist`, `hips` and the other lengths | cm |
| `body_fat` | Percent, 0 to 100 |
| Sleep times | A number of hours, or text such as `7h 40min` |
| `mood`, `energy`, `stress`, `sleep_quality` | 1 to 5 |

For another unit, or words in place of numbers, write one
[measure](../../tracking/profile/corpus/_schema/measures/measures.schema.md) for that property. It then holds
for the whole vault, daily notes included.

## Check your notes

This part is optional, and needs [Node.js](https://nodejs.org). In the folder of your notes, put a root file
such as `my-health.corpus-schema.md`:

```yaml
---
corpus-schema: 0
level: 2
extends:
  health: "@osdlc/corpus-profile-health"
  tracking: "@osdlc/corpus-profile-tracking"
uses: [health/*, tracking/*]
---
```

Those names find the packages where npm installed them. To install nothing, copy the `corpus/` folder of each
to sit near your notes and name it by path. Then run `npx @osdlc/corpus-schema validate .` in the folder of notes.

Nothing is required, a blank property is fine, and so is any property of your own.

## License

`MIT OR Apache-2.0`, at your option. See [LICENSE-MIT](LICENSE-MIT) and
[LICENSE-APACHE](LICENSE-APACHE).
