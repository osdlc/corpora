---
$schema: https://json-schema.org/draft/2020-12/schema
title: Panel
description: Measures that are taken together, panels/<slug>.md. The id is the file name.
type: object
additionalProperties: false
required: [title, category, measures, sources]
x-id-pattern: "^[a-z0-9]+(-[a-z0-9]+)*$"
properties:
  title:
    description: The name to show.
    type: string
    minLength: 1
  aliases:
    description: Other names, such as "CMP".
    type: array
    minItems: 1
    uniqueItems: true
    items: { type: string, minLength: 1 }
  category:
    description: The part of health it belongs to.
    enum: [body, vitals, activity, sleep, mind, intake, cycle, lab]
  measures:
    description: What it always has, in the order a form shows them.
    type: array
    minItems: 1
    uniqueItems: true
    items: { type: string, x-ref: measures, x-ref-form: id }
  measures_optional:
    description: What it may also have.
    type: array
    minItems: 1
    uniqueItems: true
    items: { type: string, x-ref: measures, x-ref-form: id }
  sources:
    description: Where the list comes from.
    type: array
    minItems: 1
    uniqueItems: true
    items: { type: string, x-ref: sources, x-ref-form: id }
---

# Panels

One record per set of measures that share one reading: one press of a cuff, one tube of blood. An app
can use it to draw a form, and to keep the readings of one occasion together.

Labs differ in what they put in a panel. `measures` is what the source says it has, and
`measures_optional` is what it often comes with.
