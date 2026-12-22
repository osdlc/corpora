---
x-abstract: true
x-extends: works
$schema: https://json-schema.org/draft/2020-12/schema
title: Game
description: >-
  One video game.
type: object
properties:
  developers:
    description: Who made it.
    $ref: "#/$defs/names"
  publishers:
    description: Who published it.
    $ref: "#/$defs/names"
  platforms:
    description: What you have it for, such as Switch or PC.
    $ref: "#/$defs/names"
  steam_id:
    description: Its app id on Steam.
    $ref: "#/$defs/number-id"
  igdb_id:
    description: Its number at IGDB.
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

# Games

One note per game, whatever you play it on. `platforms` is what you have it for, and a
[log](../logs/logs.schema.md) can say in `medium` which one you played that time. Time played goes in
the log's `minutes`.

The fields that all media share are in [works](../works/works.schema.md).
