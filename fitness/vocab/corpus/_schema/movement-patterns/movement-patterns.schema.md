---
$schema: https://json-schema.org/draft/2020-12/schema
title: Movement pattern
description: >-
  One broad way of moving, movement-patterns/<slug>.md. The id is the file name.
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
  sources:
    description: A page that names the pattern. The definition is ours.
    type: array
    minItems: 1
    uniqueItems: true
    items: { type: string, x-ref: sources, x-ref-form: id }
---

# Movement patterns

A coarse sorting of exercises by how the body moves, for balancing a program or finding a substitute.
There is no agreed list. The six from squat to vertical pull that name a source are the most widely shared.

`core` and `isolation` are kinds of exercise more than patterns of movement. They are here because
every exercise needs a place, and those that train the trunk or one joint fit no other.
