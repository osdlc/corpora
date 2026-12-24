---
x-abstract: true
x-extends: works
$schema: https://json-schema.org/draft/2020-12/schema
title: Show
description: >-
  One series, on television or streamed. Its seasons and episodes are not records of their own.
type: object
properties:
  creator:
    description: Who created it.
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
    description: The usual length of an episode, in minutes.
    type: [number, "null"]
    exclusiveMinimum: 0
  seasons:
    description: How many seasons it has.
    type: [integer, "null"]
    minimum: 0
  episodes:
    description: How many episodes it has, in all seasons.
    type: [integer, "null"]
    minimum: 0
  imdb_id:
    description: The IMDb id of the series, such as tt0052520.
    type: [string, "null"]
    pattern: "^tt[0-9]{7,}$"
  tmdb_id:
    description: Its id under /tv/ at The Movie Database. TMDB numbers films and shows apart.
    $ref: "#/$defs/number-id"
  tvdb_id:
    description: Its series id at TheTVDB.
    $ref: "#/$defs/number-id"
$defs:
  names:
    type: [array, string, "null"]
    items: { type: string }
  number-id:
    type: [integer, string, "null"]
    minimum: 1
    pattern: "^[1-9][0-9]*$"
---

# Shows

One note per series. A season or an episode has no note: a [log](../logs/logs.schema.md) says which
ones you watched, with `season`, `episode` and `episode_end`. A series that was remade, or came back
under a new listing, gets a note for each.

The fields that all media share are in [works](../works/works.schema.md).
