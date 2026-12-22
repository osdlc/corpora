---
x-abstract: true
$schema: https://json-schema.org/draft/2020-12/schema
title: Mood
description: How you felt, at one moment or over a day.
type: object
properties:
  date:
    description: The day.
    type: [string, "null"]
    format: date
  time:
    description: The clock time, such as 08:05.
    type: [string, "null"]
    pattern: '^([01][0-9]|2[0-3]):[0-5][0-9](:[0-5][0-9])?$'
  mood_kind:
    description: moment for how you felt right then, day for the day as a whole.
    enum: [moment, day, null]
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
  emotions:
    description: Words for what you felt, such as calm or worried.
    type: [array, "null"]
    items: { type: string }
  context:
    description: What it had to do with, such as work, family or weather.
    type: [array, "null"]
    items: { type: string }
---

# Moods

One record per check-in, for people who note their mood more than once a day or want to say why. For
one value a day, the daily note's `mood` is enough.

- `mood` runs from unpleasant to pleasant. To use words, put them in order in the `values` of a
  [measure](https://github.com/osdlc/corpora/blob/main/tracking/profile/corpus/_schema/measures/measures.schema.md)
  for `mood`.
- `emotions` and `context` take any words.

Apple's State of Mind has the same parts: a kind (momentary emotion or daily mood), a valence,
labels and associations.
