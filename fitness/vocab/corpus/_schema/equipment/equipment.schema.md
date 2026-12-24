---
$schema: https://json-schema.org/draft/2020-12/schema
title: Equipment
description: >-
  One thing used in training, equipment/<slug>.md. The id is the file name.
type: object
additionalProperties: false
required: [title, summary, family]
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
  family:
    description: >-
      The group it is listed under. support holds the body or the bar, such as a bench or a rack, and
      an attachment is fixed to something else.
    enum: [free-weight, machine, cable, band, bodyweight, suspension, implement, support, attachment, wearable, cardio-machine, sports-gear, facility]
  parent:
    description: >-
      The broader equipment it is one of, or, for an attachment, what it is fixed to.
    type: string
    x-ref: equipment
    x-ref-form: id
  free_exercise_db:
    description: The label free-exercise-db uses for it.
    type: string
    minLength: 1
  wger_id:
    description: The number the wger app gives it.
    type: string
    pattern: "^[0-9]+$"
  sources:
    description: Where the outside identifiers and labels come from.
    type: array
    minItems: 1
    uniqueItems: true
    items: { type: string, x-ref: sources, x-ref-form: id }
---

# Equipment

One record per piece of equipment, and per place that an exercise needs, such as a pool. `bodyweight`
is the record for no equipment, so an exercise always has one to name.

For someone who has only a barbell, look at `parent` as well: an [EZ bar](../../equipment/ez-bar.md) is a
kind of barbell, and an exercise that needs one may be possible with the other.
