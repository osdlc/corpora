---
$schema: https://json-schema.org/draft/2020-12/schema
x-extends: tracking/measures
title: Health measure
description: >-
  One thing that can be measured about a person, measures/<slug>.md. The id is the file name. It
  builds on the tracking profile's measure and fills in what an app needs to store and convert a
  value.
type: object
additionalProperties: false
required: [title, category, property, quantity, value_type, aggregation, sources]
x-id-pattern: "^[a-z0-9]+(-[a-z0-9]+)*$"
properties:
  title:
    description: The name to show.
    type: string
    minLength: 1
  aliases:
    description: Other names people type or a lab prints, such as "A1C". Obsidian finds the note by these.
    type: array
    minItems: 1
    uniqueItems: true
    items: { type: string, minLength: 1 }
  category:
    description: The part of health it belongs to.
    enum: [body, vitals, activity, sleep, mind, intake, cycle, lab]
  specimen:
    description: For a lab test, what is tested.
    enum: [blood, urine]
  property:
    description: The property or column to keep it in. No two records have the same one.
    type: string
    pattern: "^[a-z][a-z0-9]*(_[a-z0-9]+)*$"
  quantity:
    type: string
  value_type:
    enum: [integer, number, boolean, enum]
  unit:
    description: The unit its values are stored in, in plain letters, such as mg/dL or 10^3/uL.
    type: string
  ucum:
    description: The UCUM code for the unit.
    type: string
  alt_unit:
    description: Another unit people use for it, such as lb for a weight or mmol/L for a cholesterol.
    type: string
    minLength: 1
  alt_ucum:
    description: The UCUM code for the other unit.
    type: string
    minLength: 1
  alt_factor:
    description: Multiply a value in unit by this, then add alt_offset, to get it in alt_unit.
    type: number
    exclusiveMinimum: 0
  alt_offset:
    description: What to add after multiplying. Omitted when it is 0.
    type: number
  values:
    type: array
    minItems: 2
    uniqueItems: true
    items: { type: string, minLength: 1 }
  min: { type: number }
  max: { type: number }
  aggregation:
    type: string
  derived_from:
    type: array
    minItems: 1
  healthkit:
    type: string
    pattern: "^HK[A-Za-z0-9]+$"
  health_connect:
    type: string
    pattern: "^[A-Za-z0-9]+Record$"
  nhanes_variable:
    description: The variable that holds it in NHANES, the US health survey. A pointer to published results.
    type: string
    pattern: "^[A-Z0-9]+$"
  sources:
    description: Where the values above come from.
    type: array
    minItems: 1
    uniqueItems: true
    items: { type: string, x-ref: sources, x-ref-form: id }
dependentRequired:
  unit: [ucum]
  ucum: [unit]
  alt_unit: [unit, alt_ucum, alt_factor]
  alt_ucum: [alt_unit]
  alt_factor: [alt_unit]
  alt_offset: [alt_unit]
allOf:
  - if:
      properties: { value_type: { enum: [integer, number] }, quantity: { not: { const: score } } }
      required: [value_type, quantity]
    then: { required: [unit] }
  - if:
      properties: { value_type: { const: enum } }
      required: [value_type]
    then: { required: [values] }
  - if:
      properties: { category: { const: lab } }
      required: [category]
    then: { required: [specimen] }
---

# Measures

One record per measure, named by its slug: `weight.md`, `ldl-cholesterol.md`. This file's frontmatter
and [the tracking profile's measure](https://github.com/osdlc/corpora/blob/main/tracking/profile/corpus/_schema/measures/measures.schema.md)
are the schema. The rules a description does not say:

- A slug and a `property` never change once an app uses them, and are never given to another measure.
- Values are stored in `unit`. An app that shows `alt_unit` converts on the way in and out:
  `alt = value * alt_factor + alt_offset`.
- A percentage is 0 to 100. HealthKit counts one as 0 to 1, so multiply on the way in.
- A name that is also a nutrient has `blood` in its slug: `blood-iron` is a lab result, and `iron` is
  what someone eats.
- A unit, a factor or an outside name goes in only when one of the record's `sources` gives it.
- `direction` is left out. Which way is better depends on the person.
- A normal range is not here. It depends on age, sex and the lab, and belongs in a research package.
