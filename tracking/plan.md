# What to track, in order

Written 2026-12-22. It ranks the things people track, says what each one needs here, and says what
the first types leave out.

## What the ranking rests on

**What people track.** Two studies of different people, ten years apart, put the same things near the top.

| | US adults, by app or device ([YouGov, March 2024](https://yougov.com/en-us/articles/49119-americans-health-tracking-habits-2024), 1,181 people) | Quantified self speakers ([Choe and others, 2014](https://my.eng.utah.edu/~cs5540/au16/readings/PersonalInformatics-Choe2014.pdf), 52 talks) |
| --- | --- | --- |
| Exercise and activity | 35% | 40% |
| Food | with weight | 31% |
| Weight | 27%, with diet | 29% |
| Sleep | 24% | 25% |
| Blood pressure | 29% | not in the top five |
| Heart rate | 29% | named, no figure |
| Mood | not asked | 13% |
| Water | 16% | not named |

**What Obsidian users install.** Downloads from Obsidian's own
[plugin list](https://github.com/obsidianmd/obsidian-releases), read on 2026-12-22. They count
downloads, not people.

| Kind | Largest plugins |
| --- | --- |
| Tasks | Tasks 4,808,790. TaskNotes 3,061,299 |
| Any property, charted | Tracker 377,511. Heatmap Calendar 184,780. Heatmap Tracker 59,188. Life Tracker 50,856 |
| Movies, books, games | Media DB 86,017 |
| Time | Super Simple Time Tracker 46,058 |
| Habits | Habit Tracker 21 38,217. Habit Tracker 19,788 |
| Mood | Mood Tracker 27,510 |
| A watch or a scale | Oura Ring 9,529. Strava Sync 7,547. Garmin Health Sync 3,085 |
| Food | Macros 8,639. Food Tracker 4,612 |
| Workouts | LiftOff 4,229. FitKit 2,907 |
| Medicines, headaches, cycle | HealthDeck 197. Headache Diary 96. CycleTracker 37 |

**How they store it.**

- **A flat property in the daily note** is what the largest charting plugins read: `mood: 4`, `steps: 8420`,
  `meditate: true`. Heatmap Tracker and Life Tracker chart those, and Garmin Health Sync
  writes them. A [habit guide](https://forum.obsidian.md/t/building-a-powerful-habit-tracker-in-obsidian-a-complete-guide/92884)
  gave up nested properties because Obsidian does not fully support them.
- **A list of dates in the habit's own note** is what
  [Habit Tracker 21](https://github.com/zincplusplus/habit-tracker) and TaskNotes' repeating tasks
  use.
- **Durations** are written `7h 43min` by [Garmin Health Sync](https://github.com/davadev/Garmin-Health-Sync/blob/HEAD/docs/metrics.md),
  and as a number of hours by others.
- **What a property means** (its unit, scale and direction) sits in each plugin's settings. Life
  Tracker calls these property definitions. They stay behind when someone moves to another plugin.
  The `measures` type is this, as a note.

## The ranking

Needs: **S** a schema to fill in, **D** data that is the same for everyone, **R** research behind it.

| | Type | Needs | Lines up with | State |
| --- | --- | --- | --- | --- |
| 1 | Daily note | S | Obsidian's daily notes and property types | Drafted, `days` |
| 2 | Measures: what a property means | S, D, and R for reference ranges | UCUM units. HealthKit, Health Connect and LOINC ids | Drafted: the schema is `measures`, and the data is [`health/measures`](../health/measures/) and the fitness dimensions |
| 3 | Exercise and workouts | S, D, R | HealthKit, Health Connect, FIT | [Planned](https://github.com/osdlc/osdlc/blob/main/docs/planning/fitness-corpora.md). See below |
| 4 | Sleep | S, and R for how much sleep people need | IEEE 1752.1, HealthKit and Health Connect stages | Drafted in [the health profile](../health/profile/), `sleep-sessions` |
| 5 | Weight and body size | S | HealthKit, Health Connect, Open mHealth | Drafted in [the health profile](../health/profile/), `body-measurements` |
| 6 | Habits | S | The dates list above. Times per period, as in Loop Habit Tracker | Drafted, `habits` |
| 7 | Mood | S, and later D for emotion words | Apple's State of Mind. Daylio's five steps | Drafted in [the health profile](../health/profile/), `moods` |
| 8 | Food | D, and S for a meal log | USDA FoodData Central | Data is under way in `food/`. The meal log is next |
| 9 | Blood pressure, heart rate, lab results | S, D, R | LOINC, FHIR vital signs, Health Connect | The catalog is drafted, in [`health/measures`](../health/measures/). The types for readings are next, in the health profile |
| 10 | Movies, books and other media | S | | Under way in its own area |
| 11 | Symptoms and medicines | S, D, R | Symptom Ontology, RxNorm, HealthKit severities. Their terms are to be read first | Later |
| 12 | Time spent | S | TaskNotes time entries, iCalendar | Later |
| 13 | Self-experiments | S, with the claims profile for the result | The [claims profile](https://github.com/osdlc/osdlc/tree/main/packages/profiles/claims) | Later. Few people do it, but it is what sets quantified self apart, and weak method is a pitfall the 2014 study names |
| 14 | Cycle | S | HealthKit and Health Connect | Later |
| 15 | People and places | S | vCard, schema.org, GeoJSON | Later |
| | Water, caffeine, alcohol | | | No type. One number a day, so they are properties of `days` |
| | Muscles | D, R | | Under way in its own area |
| | Tasks | | iCalendar to-dos | No type. The Tasks and TaskNotes formats already are the standard here |
| | Money | | hledger, Beancount | No type. Plain-text accounting already has formats |

### When to start exercises and workouts

It is the most tracked thing of all, so soon:

1. **Now:** the fitness vocabulary (dimensions, ways of measuring, activity kinds). It waits for
   nothing.
2. **Then:** a workout log type. It needs the ways of measuring, not the exercises,
   since an exercise can be a plain name at first.
3. **When muscles are in:** the exercises.

### What goes in tracking, and what in health

Settled by the owner on 2026-12-22:

- **Tracking holds what works for anything**, in `tracking/profile`: the daily note, habits, and
  measures.
- **Health holds the notes about a body**, in [`health/profile`](../health/profile/): sleep, mood and body measurements now, and
  blood pressure readings and lab results next.
- **The catalog of health measures is data**, in [`health/measures`](../health/measures/): what each vital sign, lab test and
  body measure is, its unit, its outside ids, and which ones are taken together. Each fact comes from a
  public page.
- **Reference ranges are research.** They depend on age, sex and the lab, so each needs its source.

Health builds on tracking, and tracking never needs health. The daily note keeps its own `weight`, `mood`
and `sleep_duration`, since one value a day needs no other note.

## One system of measurement

The fitness plan's `dimensions` (reps, load, distance) and a health catalog's measures (resting heart
rate, glucose) are the same kind of thing as a `measures` record here. They should be one type.

`measures` therefore takes the field names and values of `dimensions`. A data corpus builds on it
with `x-extends: tracking/measures`, closes it, and requires what it needs. A field that points at
`measures` then accepts a dimension or a health measure too. For that, the fitness plan needs:

- `quantity` to gain volume, temperature, pressure and concentration.
- `value_type` to gain boolean and time (a bedtime is not a number).
- `aggregation` to gain min and count.
- `unit` to hold the unit as people write it, with the UCUM code in a field of its own. UCUM's code
  for a pound is `[lb_av]`, which nobody types.
- `external_ids` to become one flat field for each system, as the layout rules in
  [pull request 13](https://github.com/osdlc/corpora/pull/13) ask.

## What the first types found out

These hold for any type that people fill in, so they are worth settling for all of them:

- **Allow a blank.** A template leaves `mood:` empty, which reads as null. A type that says only
  `type: number` fails the note.
- **Share names on purpose.** Obsidian has one type for a property across a vault. Two profiles that
  both use `rating` or `status`, one as a number and one as text, break each other.
- **Do not use `format: date-time`.** It needs a time zone, and Obsidian writes none.
- **A fixed unit does not suit people.** Plenty of them weigh themselves in pounds. The unit has to be
  the vault's choice, said once.
- **Wikilinks in the text.** The validator reports every bare one, and an unresolved one is an
  error. In a daily note both are normal. corpus-schema needs a way to check properties and leave a
  note's text alone.
