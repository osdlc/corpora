---
$schema: https://json-schema.org/draft/2020-12/schema
x-extends: claims/study-results
title: Study result
description: >-
  What one page says about one nutrient and one question, study-results/<nutrient>/<slug>.md. The
  claims profile's study result, plus the nutrient, the date we looked and the quoted words.
type: object
additionalProperties: false
required: [title, nutrient, observed, locator, reportedIn, quotes]
x-id-pattern: "^[a-z0-9]+(-[a-z0-9]+)*$"
properties:
  title:
    type: string
    minLength: 1
  nutrient:
    description: The nutrient the page is about.
    type: string
    x-ref: nutrients/nutrients
    x-ref-form: id
  observed:
    description: The date we looked. Not the page's own date.
    type: string
    format: date
  locator:
    description: The heading on the page that the quotes are under. Some quotes may be from another part of it.
    type: string
    minLength: 1
  quotes:
    description: The page's own words, a sentence or list item each. Sentences between them may be left out.
    type: array
    minItems: 1
    items: { type: string, minLength: 1 }
  table:
    description: The rows of the page's table, as "group and limit".
    type: array
    minItems: 1
    items: { type: string, minLength: 1 }
---

# Study results

One record per page, nutrient and question. It holds the page's words and claims nothing. It is not
changed later. A new look at the page that finds something else is a new record.
