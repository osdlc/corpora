---
x-abstract: true
x-extends: works
$schema: https://json-schema.org/draft/2020-12/schema
title: Podcast
description: >-
  One podcast. Its episodes are not records of their own.
type: object
properties:
  host:
    description: Who hosts it.
    $ref: "#/$defs/names"
  publisher:
    description: Who makes it.
    type: [string, "null"]
  feed_url:
    description: The address of its RSS feed, which every podcast app can read.
    type: [string, "null"]
    format: uri
$defs:
  names:
    type: [array, string, "null"]
    items: { type: string }
---

# Podcasts

One note per podcast. An episode has no note: a [log](../logs/logs.schema.md) names it with
`episode_title`, and with `season` and `episode` where the podcast numbers them.

The fields that all media share are in [works](../works/works.schema.md).
