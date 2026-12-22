---
x-extends: tracking/measures
$schema: https://json-schema.org/draft/2020-12/schema
title: Dimension
description: >-
  One thing that a set, a lap or a session can measure, dimensions/<slug>.md. The id is the file name.
type: object
additionalProperties: false
required: [title, summary, property, quantity, value_type, aggregation, direction]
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
  property:
    description: >-
      The property or column that holds it in a log. Always the id with underscores for hyphens.
    type: string
    pattern: "^[a-z][a-z0-9]*(_[a-z0-9]+)*$"
  unit:
    description: >-
      The unit the values are stored in. Omitted for a score, a category or a text.
    enum: [kg, m, s, m/s, W, kcal, "%", /min, bpm, sets, reps, rounds, steps, floors, lengths, strokes, attempts, successes]
  ucum:
    description: The UCUM code for the unit. "1" is a plain count.
    enum: ["1", kg, m, s, m/s, W, kcal, "%", /min]
  alt_unit:
    description: Another unit people use for it, such as lb for a load.
    type: string
    minLength: 1
  alt_ucum:
    description: The UCUM code for the other unit.
    type: string
    minLength: 1
  alt_factor:
    description: Multiply a value in unit by this to get it in alt_unit.
    type: number
    exclusiveMinimum: 0
  formula:
    description: >-
      How to work it out from the dimensions in derived_from, written with their property names.
      Units are the stored ones.
    type: string
    minLength: 1
  fit_field:
    description: >-
      The field in a Garmin FIT file, as message.field, such as set.repetitions. Omitted when none
      measures the same thing.
    type: string
    pattern: "^[a-z_]+\\.[a-z0-9_]+$"
  sources:
    description: Where the outside identifiers, the unit code and the formula come from.
    type: array
    minItems: 1
    uniqueItems: true
    items: { type: string, x-ref: sources, x-ref-form: id }
allOf:
  - if:
      properties: { quantity: { enum: [score, category, text] } }
    then:
      properties: { unit: false, ucum: false }
    else:
      required: [unit, ucum]
  - if:
      properties: { value_type: { const: enum } }
    then:
      required: [values]
    else:
      properties: { values: false }
dependentRequired:
  alt_unit: [unit, alt_ucum, alt_factor]
  alt_ucum: [alt_unit]
  alt_factor: [alt_unit]
  formula: [derived_from]
  derived_from: [formula]
---

# Dimensions

One record per measurable thing, named by its slug: `reps.md`, `heart-rate-avg.md`. The type builds on
[`measures`](https://github.com/osdlc/corpora/blob/main/tracking/profile/corpus/_schema/measures/measures.schema.md)
in the tracking profile, so a workout, a weigh-in and a mood are all described the same way. The
fields not listed here (`quantity`, `value_type`, `values`, `min`, `max`, `aggregation`, `direction`,
`derived_from`, `healthkit`, `health_connect`) are explained there.

- The unit is fixed for each dimension, so that logs from different places can be added up. A person
  who thinks in pounds or miles sets a unit in their own vault, with a measure for the same
  `property`. An app that shows `alt_unit` converts on the way in and out.
- `direction` is `none` where the better way depends on the exercise. The
  [measurement profile](../measurement-profiles/measurement-profiles.schema.md) settles it.
- `derived_from` and `formula` say what to work out and not to store.
- `derived_from` holds wikilinks, such as `"[[distance]]"`, because `measures` does. The name inside
  the brackets is the id.
- A new thing to measure is a new record. It never needs a new field.
