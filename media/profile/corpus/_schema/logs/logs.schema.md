---
x-abstract: true
$schema: https://json-schema.org/draft/2020-12/schema
title: Log
description: >-
  One time through a work: a viewing, a read, a playthrough or a listen. For a show or a podcast it
  may be a season, one episode or a run of episodes.
type: object
required: [work]
properties:
  work:
    description: >-
      The note of the film, book or other work, as a wikilink in quotes that holds its file name
      with no folder.
    type: string
    x-ref: works
    x-ref-form: wikilink
  date:
    description: The day you finished, or gave up. Leave it empty when you do not know, or have not finished.
    type: [string, "null"]
    format: date
  started:
    description: The day you began, when that is not `date`.
    type: [string, "null"]
    format: date
  ended_at:
    description: The exact time you finished, with its offset, when an app recorded it. `date` is still the day.
    type: [string, "null"]
    format: date-time
  status:
    description: >-
      How it went. Empty means finished, or in progress when there is a `started` and no `date`.
    enum: [in-progress, finished, abandoned, null]
  rating:
    description: What you gave it this time, from 0.5 to 10 in half points.
    type: [number, "null"]
    minimum: 0.5
    maximum: 10
    multipleOf: 0.5
  repeat:
    description: True when you had already been through it before, even if that time is not logged.
    type: [boolean, "null"]
  season:
    description: For a show or a podcast, the season. Specials are season 0. Empty means all of it.
    type: [integer, "null"]
    minimum: 0
  episode:
    description: The episode, or the first one of several. Empty means the whole season.
    type: [integer, "null"]
    minimum: 0
  episode_end:
    description: The last episode, when this log covers a run of them.
    type: [integer, "null"]
    minimum: 0
  episode_title:
    description: The episode's title.
    type: [string, "null"]
  medium:
    description: >-
      How you took it in, in your own words: cinema, streaming, disc, paperback, ebook, audiobook,
      Switch.
    type: [string, "null"]
  minutes:
    description: The time you spent on it, in minutes. Useful for a game or a book.
    type: [number, "null"]
    minimum: 0
  with:
    description: Who you were with.
    $ref: "#/$defs/texts"
  tags:
    description: Obsidian tags.
    $ref: "#/$defs/texts"
$defs:
  texts:
    type: [array, string, "null"]
    items: { type: string }
---

# Logs

One note per time through a [work](../works/works.schema.md). The body is your review or notes.
Start the file name with the day, such as `2026-10-31 Night of the Living Dead.md`, so that the
folder sorts by date.

- Only `work` is required. A log with nothing else says that you finished it on a day you do not
  remember.
- `work` is a wikilink such as `"[[Night of the Living Dead (1968)]]"`, with the quotes. It finds the
  note by its file name in any folder of works, so no two works may share a name.
- A second viewing is a second log, with its own rating and company. Set `repeat: true`.
- A book you gave up on and later finished is two logs, the first with `status: abandoned`.
- For a show, log what you want to remember: a season, one episode, or a sitting of several.

| You watched | `season` | `episode` | `episode_end` |
| --- | --- | --- | --- |
| The whole show | | | |
| Season 2 | 2 | | |
| Season 2, episode 5 | 2 | 5 | |
| Season 2, episodes 5 to 8 | 2 | 5 | 8 |
