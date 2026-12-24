---
$schema: https://json-schema.org/draft/2020-12/schema
title: Modality
description: >-
  One tradition or style of training, modalities/<slug>.md. The id is the file name.
type: object
additionalProperties: false
required: [title, summary]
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
  free_exercise_db:
    description: The category label free-exercise-db uses for it.
    type: string
    minLength: 1
  sources:
    description: Where the outside identifiers and labels come from.
    type: array
    minItems: 1
    uniqueItems: true
    items: { type: string, x-ref: sources, x-ref-form: id }
---

# Modalities

The style of training an exercise comes from. An exercise can have several.
