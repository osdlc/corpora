---
$schema: https://json-schema.org/draft/2020-12/schema
title: Competition lift
description: >-
  One lift that a barbell sport is judged on, competition-lifts/<slug>.md. The id is the file name.
type: object
additionalProperties: false
required: [title, summary, sport, sort_order]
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
  sport:
    description: The sport. weightlifting is the Olympic one.
    enum: [powerlifting, weightlifting]
  sort_order:
    description: Its place in a list.
    type: integer
    minimum: 0
  openpowerlifting:
    description: The letter OpenPowerlifting uses for a meet with this lift alone.
    type: string
    pattern: "^[SBD]$"
  sources:
    description: Where the outside identifiers and labels come from.
    type: array
    minItems: 1
    uniqueItems: true
    items: { type: string, x-ref: sources, x-ref-form: id }
---

# Competition lifts

The lifts that make up a total. `sort_order` is the order they are done in at a meet. The exercise that is
the lift will point here.
