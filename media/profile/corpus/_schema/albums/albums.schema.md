---
x-abstract: true
x-extends: works
$schema: https://json-schema.org/draft/2020-12/schema
title: Album
description: >-
  One album, EP, single or other release that you listen to as a whole.
type: object
properties:
  artists:
    description: Who recorded it.
    $ref: "#/$defs/names"
  label:
    description: The record label.
    type: [string, "null"]
  track_count:
    description: How many tracks it has.
    type: [integer, "null"]
    minimum: 0
  runtime:
    description: Its length in minutes.
    type: [number, "null"]
    exclusiveMinimum: 0
  musicbrainz_id:
    description: The id of its MusicBrainz release group, which covers every version of the album.
    type: [string, "null"]
    pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$"
$defs:
  names:
    type: [array, string, "null"]
    items: { type: string }
---

# Albums

One note per album, whatever pressing or reissue you play. A [log](../logs/logs.schema.md) is one
listen through. Single song plays are not logged here: a scrobbling service counts those better.

The fields that all media share are in [works](../works/works.schema.md).
