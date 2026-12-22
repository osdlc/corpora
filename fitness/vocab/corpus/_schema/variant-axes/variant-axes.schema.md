---
$schema: https://json-schema.org/draft/2020-12/schema
title: Variant axis
description: >-
  One way that versions of a movement differ, variant-axes/<slug>.md. The id is the file name.
type: object
additionalProperties: false
required: [title, summary, values]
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
  values:
    description: The values an exercise can have on this axis.
    type: array
    minItems: 2
    uniqueItems: true
    items: { type: string, pattern: "^[a-z0-9]+(-[a-z0-9]+)*$" }
---

# Variant axes

A squat with a dumbbell and a squat with a barbell differ on one axis, the implement. Naming the axes lets
an app say what makes two exercises different and offer the nearest one. A value's meaning is in the
record's text where its name is not enough.
