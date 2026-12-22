---
$schema: https://json-schema.org/draft/2020-12/schema
title: Muscle group
description: >-
  A set of muscles that people name together, muscle-groups/<slug>.md. The id is the file name.
type: object
additionalProperties: false
required: [title, kind, region]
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
  kind:
    description: >-
      functional (muscles that do one job), region (muscles in one place), compartment (muscles that
      share a sheath) or chain (a training term for muscles that work in line).
    enum: [functional, region, compartment, chain]
  parent:
    description: The larger group it belongs to.
    type: string
    x-ref: muscle-groups
    x-ref-form: id
  region:
    description: The part of the body it is in.
    type: string
    x-ref: body-regions
    x-ref-form: id
  uberon_id:
    description: Its id in the Uberon anatomy ontology, where Uberon has a matching group.
    type: string
    pattern: "^UBERON:[0-9]{7}$"
  fma_id:
    description: Its id in the Foundational Model of Anatomy, as Uberon lists it.
    type: string
    pattern: "^FMA:[0-9]+$"
  wger_id:
    description: The number the wger app gives it.
    type: string
    pattern: "^[0-9]+$"
  free_exercise_db:
    description: The muscle name that Free Exercise DB uses for it.
    type: string
    minLength: 1
  wikipedia:
    description: The English Wikipedia page, as Uberon lists it.
    type: string
    format: uri
    pattern: "^https://en\\.wikipedia\\.org/wiki/"
  sources:
    description: Where the outside ids come from.
    type: array
    minItems: 1
    uniqueItems: true
    items: { type: string, x-ref: sources, x-ref-form: id }
---

# Muscle groups

One record per group, named by its slug: `hamstrings.md`. The rules a description does not say:

- A muscle names its groups. A group does not list its muscles, so the two cannot disagree. Find
  the members with a query, or in Obsidian's backlinks.
- A group and a muscle never share a slug or a title, so a link by name finds one note. The muscle
  is `trapezius` and the group is `traps`.
- Movement patterns, such as push, pull and hinge, are not groups. They describe an exercise.
