---
$schema: https://json-schema.org/draft/2020-12/schema
title: Measurement profile
description: >-
  One way of measuring a performance, measurement-profiles/<slug>.md. The id is the file name.
type: object
additionalProperties: false
required: [title, summary, shape, required_dimensions, primary_dimension, primary_direction, load_mode]
x-id-pattern: "^[a-z0-9]+(-[a-z0-9]+)*$"
properties:
  title:
    description: The name to show.
    type: string
    minLength: 1
  aliases:
    description: Other names people type or log. Obsidian finds the note by these.
    type: array
    minItems: 1
    uniqueItems: true
    items: { type: string, minLength: 1 }
  summary:
    description: One or two sentences that say what it is.
    type: string
    minLength: 1
  shape:
    description: >-
      How it is entered. set is a count of reps, timed is against a clock, distance is one distance,
      continuous is an effort with totals, rounds is a repeated circuit, and score is a result.
    enum: [set, timed, distance, continuous, rounds, score]
  required_dimensions:
    description: What an entry must have.
    type: array
    minItems: 1
    uniqueItems: true
    items: { type: string, x-ref: dimensions, x-ref-form: id }
  optional_dimensions:
    description: What an entry may have as well. A form offers these only when asked.
    type: array
    minItems: 1
    uniqueItems: true
    items: { type: string, x-ref: dimensions, x-ref-form: id }
  derived_dimensions:
    description: What an app works out from the others, and nobody types.
    type: array
    minItems: 1
    uniqueItems: true
    items: { type: string, x-ref: dimensions, x-ref-form: id }
  primary_dimension:
    description: The one that a best or a ranking goes by. It is one of required_dimensions.
    type: string
    x-ref: dimensions
    x-ref-form: id
  primary_direction:
    description: Which way is better for the primary dimension. none when it depends on the activity.
    enum: [higher, lower, none]
  load_mode:
    description: >-
      What load means here. external is a weight that is moved, added is extra weight on top of the
      body, assisted is weight taken off it, and none is no weight.
    enum: [external, added, assisted, none]
---

# Measurement profiles

One record per way of measuring. An exercise or an activity kind names one, and an app then knows what
to ask for:

| | Required | Best by |
| --- | --- | --- |
| [Reps and load](../../measurement-profiles/reps-load.md) | reps, load | the most load |
| [Hold](../../measurement-profiles/hold.md) | duration | the longest time |
| [Distance and time](../../measurement-profiles/distance-duration.md) | distance, duration | the furthest |
| [For time](../../measurement-profiles/for-time.md) | duration | the shortest time |

- A dimension is in one of the three lists at most.
- A new kind of workout is a new record. It never needs a new field.
- Intervals are not a profile. Eight times 30 seconds on and 30 off is a run of entries, each with
  the profile of its exercise. How they are grouped belongs to the log.
