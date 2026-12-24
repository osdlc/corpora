---
$schema: https://json-schema.org/draft/2020-12/schema
x-extends: claims/statements
title: Statement
description: >-
  A claim about one field of one nutrient, statements/<nutrient>/<slug>.md. The claims profile's
  statement, plus the nutrient, the field, its notes and a status.
type: object
additionalProperties: false
required: [title, nutrient, field, status, hasEvidenceLines]
x-id-pattern: "^[a-z0-9]+(-[a-z0-9]+)*$"
properties:
  title:
    type: string
    minLength: 1
  nutrient:
    description: The nutrient the claim is about. Repeats proposition.subject.
    type: string
    x-ref: nutrients/nutrients
    x-ref-form: id
  field:
    description: The field of the nutrient's record that the claim backs. Repeats proposition.predicate.
    enum: [role, too_little, too_much, upper_limits]
  notes:
    description: The limits the source puts on the claim. The same as the notes in the nutrient's record.
    type: array
    minItems: 1
    items: { type: string, minLength: 1 }
  status:
    description: current (holds now), superseded (a later statement replaced it) or disputed.
    enum: [current, superseded, disputed]
  supersedes:
    description: The statement this one replaced, which has status superseded.
    type: string
    x-ref: statements
---

# Statements

One record per claim, in a folder per nutrient: `statements/iron/iron-too-much.md`. The
proposition's `object` is the value in the nutrient's record, word for word, and `notes` are its
notes.

Strength is about the evidence, not about how likely the claim is. A page that a health agency
writes for the public sums up studies and is not one itself, so its claims are `moderate`. None is
`strong` yet: that would take the reviews behind the page.
