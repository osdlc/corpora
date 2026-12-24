---
$schema: https://json-schema.org/draft/2020-12/schema
title: Muscle
description: >-
  One muscle, or a named part of one, muscles/<slug>.md. The id is the file name.
type: object
additionalProperties: false
required: [title, kind, region, groups, trainable, sources]
x-id-pattern: "^[a-z0-9]+(-[a-z0-9]+)*$"
properties:
  title:
    description: The name to show, in English anatomical use. No other record in the corpus has the same one.
    type: string
    minLength: 1
  latin:
    description: The Latin name. Omitted for a part that has none of its own here.
    type: string
    minLength: 1
  aliases:
    description: Other names people type or log, such as "Side delt". Obsidian finds the note by these.
    type: array
    minItems: 1
    uniqueItems: true
    items: { type: string, minLength: 1 }
  kind:
    description: >-
      muscle (one muscle), part (a named part of one, such as a head), complex (several muscles
      counted as one) or series (many small muscles of the same kind, such as the lumbricals).
    enum: [muscle, part, complex, series]
  part_of:
    description: The muscle or complex this one belongs to.
    type: string
    x-ref: muscles
    x-ref-form: id
  region:
    description: The part of the body it is in.
    type: string
    x-ref: body-regions
    x-ref-form: id
  groups:
    description: The groups that people and apps count it in.
    type: array
    minItems: 1
    uniqueItems: true
    items: { type: string, x-ref: muscle-groups, x-ref-form: id }
  trainable:
    description: >-
      True when people train it on purpose. This is our own judgment, for an app that wants a
      short list.
    type: boolean
  actions:
    description: What it does when it shortens, as joint actions. The main ones come first.
    type: array
    minItems: 1
    uniqueItems: true
    items: { type: string, x-ref: joint-actions, x-ref-form: id }
  origin:
    description: Where it starts, usually the end that moves least.
    type: string
    minLength: 1
  insertion:
    description: Where it ends, usually the end that moves most.
    type: string
    minLength: 1
  nerves:
    description: >-
      The nerves that supply it. C, T, L and S with a number name spinal nerves, given only where
      the source names no other nerve.
    type: array
    minItems: 1
    uniqueItems: true
    items: { type: string, minLength: 1 }
  uberon_id:
    description: Its id in the Uberon anatomy ontology.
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
  wikipedia:
    description: The English Wikipedia page, as Uberon lists it.
    type: string
    format: uri
    pattern: "^https://en\\.wikipedia\\.org/wiki/"
  sources:
    description: Where the values above come from.
    type: array
    minItems: 1
    uniqueItems: true
    items: { type: string, x-ref: sources, x-ref-form: id }
  research:
    description: The web page with the quotes behind this record. Omitted when there are none.
    type: string
    format: uri
    pattern: "^https://"
---

# Muscles

One record per muscle, named by its slug: `latissimus-dorsi.md`. This file's frontmatter is the
schema and the only list of the fields. The rules a description does not say:

- A slug never changes once an app uses it, and is never given to another muscle.
- `origin`, `insertion`, `nerves` and `actions` go in only when a source states them. A record
  without them has only names and ids so far.
- To find the muscles that oppose this one, take the `opposite` of each of its actions and look for
  the muscles that have it. That is why there is no field for antagonists.
- A part repeats what it shares with its muscle, so that it can be read alone.
- The body says what the fields cannot, such as where sources disagree.
