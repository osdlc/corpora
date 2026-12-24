---
x-abstract: true
$schema: https://json-schema.org/draft/2020-12/schema
title: Habit
description: Something you want to do often, or to stop doing. One note for each habit.
type: object
properties:
  property:
    description: >-
      The daily note property that says whether it happened, such as meditate. Leave it out when
      you list the days in entries.
    type: [string, "null"]
    minLength: 1
  habit_kind:
    description: do for a habit to build, quit for one to break.
    enum: [do, quit, null]
  measure:
    description: >-
      For a habit with an amount, a wikilink to the note of the measure that holds it, such as
      Daily water. The file name alone, with no folder.
    type: [string, "null"]
    x-ref: measures
    x-ref-form: wikilink
  target:
    description: The amount that counts as done, in the unit of the measure.
    type: [number, "null"]
  target_kind:
    description: Whether to reach the target or to stay within it.
    enum: [at-least, at-most, null]
  times:
    description: >-
      How many times it should happen in each period. 3 with per week is three times a week.
    type: [integer, "null"]
    minimum: 0
  per:
    description: The period.
    enum: [day, week, month, null]
  every:
    description: >-
      How many periods it covers, for a habit such as once every 2 weeks. 1 when missing.
    type: [integer, "null"]
    minimum: 1
  started:
    description: The day you started.
    type: [string, "null"]
    format: date
  ended:
    description: The day you stopped tracking it.
    type: [string, "null"]
    format: date
  entries:
    description: The days it happened, for habits kept in this note and not in daily notes.
    type: [array, "null"]
    items: { type: string, format: date }
---

# Habits

One record per habit. The days themselves are in one of two places:

- **In daily notes**, as a checkbox. `property` names it. This is what most people do.
- **In this note**, as a list of dates in `entries`, for a habit that you keep apart from a daily
  note.

A ticked checkbox and a date in `entries` both say that it happened. For a habit with
`habit_kind: quit` that is a slip, so name the property after what you are avoiding, `phone_in_bed`
and not `no_phone_in_bed`.

A habit with an amount names a [measure](../measures/measures.schema.md). A day counts when that
measure's property meets `target`.
