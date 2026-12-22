---
$schema: https://json-schema.org/draft/2020-12/schema
x-extends: claims/documents
title: Document
description: >-
  A book, paper or data file that we quote, documents/<slug>.md. The claims profile's document, plus
  who wrote it, when, and its license.
type: object
additionalProperties: false
required: [title, documentType, publisher, year, urls]
x-id-pattern: "^[a-z0-9]+(-[a-z0-9]+)*$"
properties:
  authors:
    type: string
    minLength: 1
  publisher:
    description: The publisher, or the journal of a paper.
    type: string
    minLength: 1
  year:
    type: integer
  license:
    description: An SPDX license id, or a LicenseRef- id. Omitted when the page we read states none.
    type: string
    minLength: 1
---

# Documents

One record per book, paper or data file. The license says how the document may be reused. We quote a
sentence or less at a time.
