---
$schema: https://json-schema.org/draft/2020-12/schema
x-extends: claims/documents
title: Document
description: >-
  A page that we quote, documents/<slug>.md. The claims profile's document, plus its publisher,
  edition and license. The slug is the one the data's own source record has.
type: object
additionalProperties: false
required: [title, documentType, publisher, edition, urls, license, license_url]
x-id-pattern: "^[a-z0-9]+(-[a-z0-9]+)*$"
properties:
  publisher:
    type: string
    minLength: 1
  edition:
    description: The date the page states for itself.
    type: string
    minLength: 1
  license:
    description: An SPDX license id, or a LicenseRef- id where SPDX has none.
    type: string
    minLength: 1
  license_url:
    description: The page that states the license.
    type: string
    format: uri
    pattern: "^https://"
---

# Documents

One record per page quoted. A page is quoted only when its license allows it.
