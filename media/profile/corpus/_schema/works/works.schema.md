---
x-abstract: true
$schema: https://json-schema.org/draft/2020-12/schema
title: Work
description: >-
  A film, show, book, game, album, podcast or anything else you can watch, read, play or listen to.
  The kinds of media build on this type.
type: object
required: [title]
properties:
  title:
    description: The title, written in full. It may hold characters that a file name cannot, such as a colon.
    type: string
    minLength: 1
  original_title:
    description: The title in the work's first language, when that is not `title`.
    type: [string, "null"]
  year:
    description: >-
      The year it first came out. For a show or a podcast, the year it started. Write a number. Text
      that starts with four digits passes too, since the Media DB plugin writes "1968" and, for a
      show, "1959–1964". A reader takes the first four digits.
    type: [integer, string, "null"]
    pattern: "^[0-9]{4}"
  genres:
    description: Your own words for its genres.
    $ref: "#/$defs/texts"
  language:
    description: The language you watched, read or heard it in.
    type: [string, "null"]
  image:
    description: The web address of a poster or cover. Obsidian can show it on a card.
    type: [string, "null"]
  url:
    description: A page about it.
    type: [string, "null"]
  wikidata_id:
    description: Its Wikidata item, such as Q623051. Wikidata lists the ids that other sites use for it.
    type: [string, "null"]
    pattern: "^Q[1-9][0-9]*$"
  status:
    description: Where you are with it now. A summary for tables; the logs hold the history.
    enum: [planned, in-progress, paused, finished, abandoned, null]
  rating:
    description: What you think of it now, from 0.5 to 10 in half points. Leave it empty until you rate it.
    type: [number, "null"]
    minimum: 0.5
    maximum: 10
    multipleOf: 0.5
  last:
    description: The last day you finished it.
    type: [string, "null"]
    format: date
  tags:
    description: Obsidian tags.
    $ref: "#/$defs/texts"
$defs:
  texts:
    type: [array, string, "null"]
    items: { type: string }
---

# Works

What every kind of media has in common. You rarely keep a record of this type itself: use
[films](../films/films.schema.md), [books](../books/books.schema.md) and the others, which add
their own fields to these.

- Only `title` is required.
- Any field may be left empty, so a template can list them all.
- A field for names or genres takes a list. One value may be plain text.
- `status`, `rating` and `last` are yours; the rest are facts about the work. If you publish a list
  of works for other people, leave those three out.
- The three are a summary. When they and the [logs](../logs/logs.schema.md) disagree, the logs are
  right.
- The type is open, so you can keep fields of your own, and those that a plugin writes.

## A kind of media that is not here

Build your own type on this one, and logs can point at it like any other. Board games, for example,
in `_schema/board-games/board-games.schema.md` of your own corpus:

```yaml
$schema: https://json-schema.org/draft/2020-12/schema
title: Board game
x-extends: media/works
type: object
properties:
  designer: { type: [array, string, "null"], items: { type: string } }
  max_players: { type: [integer, "null"] }
```
