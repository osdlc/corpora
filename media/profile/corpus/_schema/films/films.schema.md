---
x-abstract: true
x-extends: works
$schema: https://json-schema.org/draft/2020-12/schema
title: Film
description: >-
  One film: a feature, a short, a documentary or a TV movie.
type: object
properties:
  director:
    description: Who directed it.
    $ref: "#/$defs/names"
  writer:
    description: Who wrote it.
    $ref: "#/$defs/names"
  actors:
    description: The cast you want to remember.
    $ref: "#/$defs/names"
  country:
    description: The countries it was made in.
    $ref: "#/$defs/names"
  runtime:
    description: Its length in minutes.
    type: [number, "null"]
    exclusiveMinimum: 0
  imdb_id:
    description: Its IMDb id, such as tt0063350.
    type: [string, "null"]
    pattern: "^tt[0-9]{7,}$"
  tmdb_id:
    description: Its id under /movie/ at The Movie Database. TMDB numbers films and shows apart.
    $ref: "#/$defs/number-id"
  letterboxd_url:
    description: Its page on Letterboxd.
    type: [string, "null"]
    format: uri
    pattern: "^https://"
$defs:
  names:
    type: [array, string, "null"]
    items: { type: string }
  number-id:
    type: [integer, string, "null"]
    minimum: 1
    pattern: "^[1-9][0-9]*$"
---

# Films

One note per film. Name the file `Title (Year).md`, as the Media DB plugin does, so that a remake or
the book of the same name gets its own name. A film you have seen three times is still one note,
with three [logs](../logs/logs.schema.md).

This file's frontmatter is the list of the fields. The fields that all media share are in
[works](../works/works.schema.md).
