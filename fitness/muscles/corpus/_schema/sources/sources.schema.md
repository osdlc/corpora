---
$schema: https://json-schema.org/draft/2020-12/schema
title: Source
description: A page or file that values were read from, sources/<slug>.md. The id is the file name.
type: object
additionalProperties: false
required: [title, publisher, url, license, use, retrieved]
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
    description: >-
      An SPDX license id, or a LicenseRef- id where SPDX has none. NOASSERTION means that we found
      none on the page we read.
    type: string
    minLength: 1
  license_url:
    description: The page that states the license. Omitted only when the license is NOASSERTION.
    type: string
    format: uri
    pattern: "^https://"
  use:
    description: >-
      What this corpus takes from it: values, which the license must allow; facts, which we state in
      our own words and copy none of its text; or identifiers, which only point at the source.
    enum: [values, facts, identifiers]
  retrieved:
    description: The date it was read.
    type: string
    format: date
if:
  properties: { license: { const: NOASSERTION } }
then:
  properties: { use: { enum: [facts, identifiers] } }
else:
  required: [license_url]
---

# Sources

One record per book, file or paper that a value here comes from, with the license that lets us use
it. A source is registered here, with its license, before anything is taken from it.
