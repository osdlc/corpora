---
$schema: https://json-schema.org/draft/2020-12/schema
title: Body region
description: A large part of the body, body-regions/<slug>.md. The id is the file name.
type: object
additionalProperties: false
required: [title]
x-id-pattern: "^[a-z0-9]+(-[a-z0-9]+)*$"
properties:
  title:
    description: The name to show. No other record in the corpus has the same one.
    type: string
    minLength: 1
  aliases:
    description: Other names people type or log. Obsidian finds the note by these.
    type: array
    minItems: 1
    uniqueItems: true
    items: { type: string, minLength: 1 }
---

# Body regions

The coarsest split of the body. Every muscle and every group is in one region.
