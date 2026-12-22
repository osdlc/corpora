---
$schema: https://json-schema.org/draft/2020-12/schema
title: Joint action
description: >-
  One movement at a joint, joint-actions/<slug>.md, such as elbow-flexion. The id is the file name.
type: object
additionalProperties: false
required: [title, joint]
x-id-pattern: "^[a-z0-9]+(-[a-z0-9]+)*$"
properties:
  title:
    description: The name to show. No other record in the corpus has the same one.
    type: string
    minLength: 1
  joint:
    description: The joint, or the part of the body, that moves.
    enum:
      - shoulder-blade
      - shoulder
      - elbow
      - forearm
      - wrist
      - fingers
      - thumb
      - neck
      - jaw
      - throat
      - ribs
      - trunk
      - hip
      - knee
      - ankle
      - toes
  opposite:
    description: The movement that undoes it. Omitted when the same muscles on the other side do that.
    type: string
    x-ref: joint-actions
    x-ref-form: id
---

# Joint actions

One record per movement, named joint first: `hip-extension.md`. Muscles name the actions they do,
and an exercise can name the ones it trains. When two actions are opposites, each names the other.
