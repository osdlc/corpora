---
$schema: https://json-schema.org/draft/2020-12/schema
title: Source
description: A page or file that values were read from, sources/<slug>.md. The id is the file name.
type: object
additionalProperties: false
required: [title, publisher, url, license, license_url, use, retrieved]
x-id-pattern: "^[a-z0-9]+(-[a-z0-9]+)*$"
properties:
  title:
    description: The title the publisher gives it.
    type: string
    minLength: 1
  publisher:
    type: string
    minLength: 1
  url:
    description: Where it was read.
    type: string
    format: uri
    pattern: "^https://"
  edition:
    description: The release, commit or date the page states for itself.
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
  use:
    description: >-
      What this corpus takes from it: values, which the license must allow, or identifiers, which
      only point at the source and copy none of its content.
    enum: [values, identifiers]
  retrieved:
    description: The date it was read.
    type: string
    format: date
---

# Sources

One record per page or file that a nutrient's values come from, with the license that lets us use
it. A source is registered here, with its license, before anything is taken from it.
