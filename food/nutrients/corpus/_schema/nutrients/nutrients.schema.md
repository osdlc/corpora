---
$schema: https://json-schema.org/draft/2020-12/schema
title: Nutrient
description: >-
  One nutrient that a food can be measured for, nutrients/<slug>.md. The id is the file name.
type: object
additionalProperties: false
required: [title, category, unit, sort_order, sources]
x-id-pattern: "^[a-z0-9]+(-[a-z0-9]+)*$"
properties:
  title:
    description: The name to show.
    type: string
    minLength: 1
  aliases:
    description: Other names, including the name USDA's table uses where it differs. Obsidian's own key.
    type: array
    minItems: 1
    uniqueItems: true
    items: { type: string, minLength: 1 }
  category:
    description: The kind of nutrient.
    type: string
    x-ref: nutrient-categories
    x-ref-form: id
  parent:
    description: The nutrient whose total this one is counted in. Omitted when it stands alone.
    type: string
    x-ref: nutrients
    x-ref-form: id
  unit:
    description: The unit its amounts and its Daily Value are kept in. ug is micrograms.
    enum: [kcal, g, mg, ug]
  fdc_nutrient_number:
    description: >-
      The number USDA FoodData Central gives it, as a string ("203"). It is not FoodData Central's
      nutrient id ("1003"). Omitted when no USDA page we read states one.
    type: string
    pattern: "^[0-9]{3}$"
  off_key:
    description: The key Open Food Facts uses for it. A pointer only. Omitted when none measures the same thing.
    type: string
    minLength: 1
  infoods_tagname:
    description: >-
      The FAO/INFOODS tagname, such as PROCNT. No record has one yet: FAO states no terms for
      reusing the list.
    type: string
    pattern: "^[A-Z0-9_-]+$"
  daily_value:
    description: FDA's Daily Value, in this record's unit. Omitted when FDA sets none.
    type: number
    exclusiveMinimum: 0
  kcal_per_gram:
    description: The Atwater general factor. Omitted when no source we read states one.
    type: number
    minimum: 0
  role:
    description: What it does in the body, in our own words. Omitted when no source we read says.
    type: string
    minLength: 1
  too_little:
    description: What too little of it causes. Read it with too_little_notes.
    type: string
    minLength: 1
  too_little_notes:
    description: Who and when too_little is about, and how common it is, one point each.
    $ref: "#/$defs/notes"
  too_much:
    description: What too much of it causes, or that no harm is known. Read it with too_much_notes.
    type: string
    minLength: 1
  too_much_notes:
    description: Who, which form and how much too_much is about, one point each.
    $ref: "#/$defs/notes"
  upper_limits:
    description: >-
      The most a day that the source advises, one row per group. Read it with upper_limit_notes,
      which say which intake counts. A group the source sets no limit for has no row.
    type: array
    minItems: 1
    items:
      type: object
      additionalProperties: false
      required: [group, from_months, amount]
      properties:
        group:
          description: The group, as the source names it.
          type: string
          minLength: 1
        from_months:
          description: The youngest age in the group, in months.
          type: integer
          minimum: 0
        to_months:
          description: The age in months at which the group ends. That age is not in it. Omitted when it has no end.
          type: integer
          minimum: 1
        stage:
          description: Set when the row is only for people who are pregnant or breastfeeding.
          enum: [pregnant, breastfeeding, pregnant-or-breastfeeding]
        amount:
          description: The limit per day, in this record's unit.
          type: number
          exclusiveMinimum: 0
  upper_limit_notes:
    description: Which intake the limits count, and who they are not for, one point each.
    $ref: "#/$defs/notes"
  research:
    description: >-
      The web page with the claims and quotes behind role, too_little, too_much and upper_limits.
      A plain address, so this corpus does not need the research. Omitted when there is none.
    type: string
    format: uri
    pattern: "^https://"
  sort_order:
    description: Its place in a list of all nutrients. A child comes after its parent.
    type: integer
    minimum: 0
  sources:
    description: Where the values above come from.
    type: array
    minItems: 1
    uniqueItems: true
    items: { type: string, x-ref: sources, x-ref-form: id }
dependentRequired:
  too_little_notes: [too_little]
  too_much_notes: [too_much]
  upper_limits: [upper_limit_notes]
$defs:
  notes:
    type: array
    minItems: 1
    uniqueItems: true
    items: { type: string, minLength: 1 }
---

# Nutrients

One record per nutrient, named by its slug: `protein.md`, `vitamin-b12.md`. This file's
frontmatter is the schema and the only list of the fields. The rules a description does not say:

- A slug never changes once an app uses it, and is never given to another nutrient.
- A number, a key or a Daily Value goes in only when one of the record's `sources` states it. When
  none does, leave the field out.
- `parent` says that the amount is counted inside the parent's amount. The totals of a parent's
  children need not add up to it.
- `too_little`, `too_much` and `upper_limits` are never shown without their notes. The notes hold
  the limits the source puts on the claim.
- Each of them, and `role`, has a statement in `food/evidence` that holds the same words and the
  quotes behind them. Change both together.
- The body says what the number measures when a name alone would mislead, such as folate in dietary
  folate equivalents.
