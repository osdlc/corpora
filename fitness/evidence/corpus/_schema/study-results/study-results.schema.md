---
$schema: https://json-schema.org/draft/2020-12/schema
x-extends: claims/study-results
title: Study result
description: >-
  What one source says, study-results/<source>/<slug>.md. The claims profile's study result, plus
  the kind of source, the date we looked and the quoted words.
type: object
additionalProperties: false
required: [title, kind, observed, specifiedBy, reportedIn]
x-id-pattern: "^[a-z0-9]+(-[a-z0-9]+)*$"
properties:
  title:
    type: string
    minLength: 1
  kind:
    description: What was looked at, a book, a paper or an ontology.
    enum: [book, paper, ontology]
  observed:
    description: The date we looked. Not the source's own date.
    type: string
    format: date
  locator:
    description: Where in the document, such as a page number or a term's id.
    type: string
    minLength: 1
  excerpt:
    description: The quoted text, as a W3C Web Annotation TextQuoteSelector.
    type: object
    additionalProperties: false
    required: [exact]
    properties:
      exact: { type: string, minLength: 1 }
      prefix: { type: string }
      suffix: { type: string }
  relations:
    description: An ontology's own statements, each as its relation, the id it points at and its name.
    type: array
    minItems: 1
    items: { type: string, minLength: 1 }
if:
  properties: { kind: { const: ontology } }
then:
  required: [relations]
else:
  required: [excerpt]
---

# Study results

One record per quote, or per set of relations read from an ontology. A study result says what a
source says and claims nothing. One quote can back statements about several muscles, since a
textbook often names them together.

Study results are append-only. A correction, or a later look that finds something else, is a new
record.
