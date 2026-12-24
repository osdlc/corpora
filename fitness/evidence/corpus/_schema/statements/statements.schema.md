---
$schema: https://json-schema.org/draft/2020-12/schema
x-extends: claims/statements
title: Statement
description: >-
  A claim about one field of one muscle, statements/<muscle>/<slug>.md. The claims profile's
  statement, plus the muscle, the field and a status.
type: object
additionalProperties: false
required: [title, muscle, field, status, hasEvidenceLines]
x-id-pattern: "^[a-z0-9]+(-[a-z0-9]+)*$"
properties:
  title:
    type: string
    minLength: 1
  muscle:
    description: The muscle the claim is about. Repeats proposition.subject.
    type: string
    x-ref: muscles/muscles
    x-ref-form: id
  field:
    description: >-
      The field of the muscle's record that the claim backs, or text for a claim made in the
      record's body. Repeats proposition.predicate.
    enum: [origin, insertion, nerves, actions, text]
  status:
    description: current (holds now), superseded (a later statement replaced it) or disputed.
    enum: [current, superseded, disputed]
  supersedes:
    description: The statement this one replaced, which has status superseded.
    type: string
    x-ref: statements
---

# Statements

One record per claim, in a folder per muscle: `statements/soleus/soleus-origin.md`. The
proposition's `object` is the value in the muscle's record, word for word.

Strength is about the evidence, not about how likely the claim is:

- `moderate`: a standard textbook, a study or a review says so.
- `weak`: only an ontology or a preprint says so, the source covers more than the claim, or sources
  disagree.

A statement takes the strength of its strongest supporting line, or one step less when another line
disputes it. None is `strong` yet: that would take a recent textbook or a second study that agrees.
