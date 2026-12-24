---
$schema: https://json-schema.org/draft/2020-12/schema
title: Nutrient category
description: A kind of nutrient, nutrient-categories/<slug>.md. The id is the file name.
type: object
additionalProperties: false
required: [title, sort_order]
x-id-pattern: "^[a-z0-9]+(-[a-z0-9]+)*$"
properties:
  title:
    description: The name to show.
    type: string
    minLength: 1
  sort_order:
    description: Its place in a list of categories.
    type: integer
    minimum: 0
---

# Nutrient categories

One record per kind of nutrient. Every nutrient is in one.
