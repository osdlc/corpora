---
$schema: https://json-schema.org/draft/2020-12/schema
title: Equipment class
description: >-
  One class of supportive gear in powerlifting, equipment-classes/<slug>.md. The id is the file name.
type: object
additionalProperties: false
required: [title, summary, sort_order]
x-id-pattern: "^[a-z0-9]+(-[a-z0-9]+)*$"
properties:
  title:
    description: The name to show.
    type: string
    minLength: 1
  summary:
    description: One or two sentences that say what it is.
    type: string
    minLength: 1
  sort_order:
    description: Its place in a list.
    type: integer
    minimum: 0
  openpowerlifting:
    description: The label in OpenPowerlifting's Equipment column.
    type: string
    minLength: 1
  sources:
    description: Where the outside identifiers and labels come from.
    type: array
    minItems: 1
    uniqueItems: true
    items: { type: string, x-ref: sources, x-ref-form: id }
---

# Equipment classes

What a lifter was allowed to wear when a lift was done. It belongs to a meet or a logged lift, and never
to an exercise: a squat is the same movement in every class.
