---
x-abstract: true
$schema: https://json-schema.org/draft/2020-12/schema
title: Day
description: One day, as a daily note. What you track once a day is a property of it.
type: object
properties:
  date:
    description: The day. When it is missing, the file name is the day (2026-01-05.md).
    type: [string, "null"]
    format: date
  mood:
    description: >-
      How you felt. A number or a word. The measure for it says the scale; 1 (low) to 5 (high)
      when no measure does.
    type: [number, string, "null"]
  energy:
    description: >-
      How much energy you had. A number or a word. The measure for it says the scale; 1 (low) to 5
      (high) when no measure does.
    type: [number, string, "null"]
  stress:
    description: >-
      How stressed you felt. A number or a word. The measure for it says the scale; 1 (low) to 5
      (high) when no measure does.
    type: [number, string, "null"]
  sleep_duration:
    description: >-
      Time asleep, without the time awake in bed. A number of hours, or text such as "7h 40min",
      "45min" or "7:40".
    type: [number, string, "null"]
    minimum: 0
    pattern: '^([0-9]+ ?h( ?[0-9]+ ?m(in)?)?|[0-9]+ ?m(in)?|[0-9]+:[0-5][0-9])$'
  sleep_quality:
    description: >-
      How well you slept, in your own judgement. A number or a word. The measure for it says the
      scale; 1 (low) to 5 (high) when no measure does.
    type: [number, string, "null"]
  sleep_score:
    description: The score an app or a watch gave the sleep, 0 to 100.
    type: [number, "null"]
    minimum: 0
    maximum: 100
  sleep_start:
    description: >-
      When you fell asleep. A date and time as Obsidian writes it (2026-01-05T23:10), or a clock
      time alone (23:10).
    type: [string, "null"]
    pattern: '^([0-9]{4}-[0-9]{2}-[0-9]{2}T)?([01][0-9]|2[0-3]):[0-5][0-9](:[0-5][0-9])?(Z|[+-][0-9]{2}:[0-9]{2})?$'
  sleep_end:
    description: >-
      When you woke up. A date and time as Obsidian writes it (2026-01-05T23:10), or a clock time
      alone (23:10).
    type: [string, "null"]
    pattern: '^([0-9]{4}-[0-9]{2}-[0-9]{2}T)?([01][0-9]|2[0-3]):[0-5][0-9](:[0-5][0-9])?(Z|[+-][0-9]{2}:[0-9]{2})?$'
  steps:
    description: Steps walked.
    type: [integer, "null"]
    minimum: 0
  weight:
    description: Body weight, in kg unless the measure for it says another unit.
    type: [number, "null"]
    exclusiveMinimum: 0
  water:
    description: Water drunk, in litres unless the measure for it says another unit.
    type: [number, "null"]
    minimum: 0
  caffeine:
    description: Caffeine, in mg unless the measure for it says another unit.
    type: [number, "null"]
    minimum: 0
  alcohol:
    description: Alcoholic drinks, as a count unless the measure for it says otherwise.
    type: [number, "null"]
    minimum: 0
  resting_hr:
    description: Resting heart rate, in beats per minute.
    type: [number, "null"]
    exclusiveMinimum: 0
  hrv:
    description: >-
      Heart rate variability, in ms. Apple reports SDNN and most others RMSSD, which do not
      compare. The measure for it says which.
    type: [number, "null"]
    exclusiveMinimum: 0
---

# Days

One record per day: your daily note. Every property is optional, and so is every value, since a
template leaves properties blank until you fill them in.

- Add a property for anything else you track, such as `meditate` or `pages_read`. A
  [measure](../measures/measures.schema.md) says what it means and which unit it is in.
- A checkbox answers "did it happen?". Ticked is yes and unticked is no. A blank or missing
  property means that it was not recorded, which is not the same as no.
- `sleep_start` to `sleep_score` describe the night that ended on this day.
- Track something several times a day, or with more detail, in a note of its own:
  [sleep](../sleep-sessions/sleep-sessions.schema.md), [mood](../moods/moods.schema.md) or
  [body](../body-measurements/body-measurements.schema.md). The property names are the same there.
