---
$schema: https://json-schema.org/draft/2020-12/schema
x-extends: claims/methods
title: Method
description: How a source was read, methods/<slug>.md. The claims profile's method, plus a title.
type: object
additionalProperties: false
required: [title, methodType]
x-id-pattern: "^[a-z0-9]+(-[a-z0-9]+)*$"
properties:
  title:
    type: string
    minLength: 1
---

# Methods

The steps we followed to read each kind of source, so that someone else can check them.
