# @osdlc/corpus-fitness-vocab

A shared vocabulary for workouts: what can be measured, which measurements go together, what kind of
session it was, and what it was done with. It is a
[corpus-schema](https://github.com/osdlc/osdlc/blob/main/packages/conformance/corpus-schema/SPEC.md)
corpus of plain Markdown notes.

It holds no exercises and nobody's workouts. An exercise list, a workout log or an app names a record
by its slug (`reps-load`, `running`, `barbell`), so data from different places lines up.

The package is not published yet.

## What is in it

| Type | Records | Holds |
| --- | --- | --- |
| [`dimensions`](corpus/_schema/dimensions/dimensions.schema.md) | 38 | One thing that can be measured: its unit, its range, how to add it up, and its name in Apple HealthKit, Android Health Connect and Garmin FIT |
| [`measurement-profiles`](corpus/_schema/measurement-profiles/measurement-profiles.schema.md) | 21 | Which dimensions a performance needs, may have, and is ranked by |
| [`activity-kinds`](corpus/_schema/activity-kinds/activity-kinds.schema.md) | 132 | A kind of session, its usual profile, and its id on the three platforms |
| [`equipment`](corpus/_schema/equipment/equipment.schema.md) | 117 | Weights, machines, cardio machines, sports gear and places |
| [`movement-patterns`](corpus/_schema/movement-patterns/movement-patterns.schema.md) | 15 | Squat, hinge, horizontal push and so on |
| [`modalities`](corpus/_schema/modalities/modalities.schema.md) | 12 | Styles of training, such as powerlifting or calisthenics |
| [`variant-axes`](corpus/_schema/variant-axes/variant-axes.schema.md) | 9 | How versions of an exercise differ, such as grip or stance |
| [`equipment-classes`](corpus/_schema/equipment-classes/equipment-classes.schema.md) | 6 | Raw, wraps, single-ply and the other powerlifting classes |
| [`competition-lifts`](corpus/_schema/competition-lifts/competition-lifts.schema.md) | 5 | The three powerlifts and the two Olympic lifts |
| [`sources`](corpus/_schema/sources/sources.schema.md) | 13 | Each page or file that was read, with its license |

## How a workout is measured

A **dimension** is one measurable thing. A **profile** says which of them a performance records. Every
kind of training is a profile over the same dimensions, so a new kind of workout is a new note and never
a change to a schema or a database table.

| Training | Profile | Needs | Best by |
| --- | --- | --- | --- |
| Lifting | `reps-load` | reps, load | most load |
| Pull-ups, push-ups | `reps-bodyweight` | reps | most reps |
| Planks | `hold` | duration | longest |
| Farmer's walks | `carry` | distance, load | most load |
| Running, cycling, rowing | `distance-duration` | distance, duration | furthest |
| A 5 km race | `for-time` | duration | shortest |
| Treadmill, bike, elliptical | `machine-cardio` | duration | longest |
| Swimming | `swim` | distance, duration | furthest |
| A circuit against the clock | `rounds-reps` | rounds | most rounds |
| Playing a sport | `sport-session` | duration | longest |
| A game with a score | `match` | score | depends on the sport |
| Free throws, serves | `attempts` | attempts, successes | most successes |
| Climbing | `climb` | climbing grade | hardest |

## Use it

**In a log you write by hand.** Each dimension names the property to use, so one set of squats is:

```yaml
reps: 5
load: 100
rpe: 8
```

`load` is in kilograms. To log in pounds, add a `measures` note to your vault that says `property: load`
and `unit: lb`. The [tracking profile](../../tracking/profile/) has that type. `property` names never
clash with the ones it uses: this corpus says `energy_burned` because `energy` there is how energetic
you felt.

**In a database.** Every field holds one value or a flat list, so each type is a table and each list is
a table of pairs. The slug is the key. Units are fixed per dimension, so values can be summed as they are,
and `alt_unit` and `alt_factor` give the other common unit.
A log can be one row for each value (`entry`, `dimension`, `value`) or one column for each `property`.

**From another corpus.** Name it under `references` in the root file, and point a field at it by id:

```yaml
references:
  vocab: "@osdlc/corpus-fitness-vocab"
```

```yaml
measurement_profile: { type: string, x-ref: vocab/measurement-profiles, x-ref-form: id }
```

Dimensions build on `measures` in the tracking profile, so that package has to be installed as well. A
field that accepts a `measures` record accepts a dimension.

**To import from a watch or a phone.** Look up its activity type in `activity-kinds`. Every Apple and
every Android type has one record. The [type's page](corpus/_schema/activity-kinds/activity-kinds.schema.md)
says how to go the other way.

## Sources and licenses

The records are ours, in our own words, under `MIT OR Apache-2.0`. Other data's identifiers are in them
so that apps can match it. Each record names its [sources](corpus/sources/).

| Source | Gives |
| --- | --- |
| Apple HealthKit, Android Health Connect, Garmin FIT | Names of activity types, quantities and fields |
| free-exercise-db (Unlicense) and wger | Equipment and category labels, and equipment numbers |
| OpenPowerlifting | Labels for equipment classes and lifts |
| UCUM | Unit codes |
| NSCA and Science for Sport | Which movement patterns are commonly named |
| Two papers | What the lifting effort scale means, and a formula for a one-rep max |

A record with no source holds only our own definition, which is most of the equipment and every
measurement profile.

## What is missing

- **Energy cost (METs).** The Compendium of Physical Activities gives a value for each activity and
  speed. Its site could not be reached when this was written.
- **FIT sports with no fitness use**, such as driving and motorcycling, and a few rare ones, such as
  rafting. An import sends those to `other`.
- **Links to muscles and exercises.** Those are corpora of their own.
- **Grade tables for climbing**, to compare one scale with another.

## Check it

From the repository root: `pnpm install`, then `pnpm run validate`.
