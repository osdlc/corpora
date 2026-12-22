---
x-abstract: true
$schema: https://json-schema.org/draft/2020-12/schema
title: Sleep session
description: One stretch of sleep, a night or a nap.
type: object
properties:
  date:
    description: The day you woke up.
    type: [string, "null"]
    format: date
  sleep_start:
    description: >-
      When you fell asleep. A date and time as Obsidian writes it (2026-01-05T23:10), or a clock
      time alone (23:10).
    type: [string, "null"]
    pattern: '^([0-9]{4}-[0-9]{2}-[0-9]{2}T)?([01][0-9]|2[0-3]):[0-5][0-9](:[0-5][0-9])?(Z|[+-][0-9]{2}:[0-9]{2})?$'
  sleep_end:
    description: >-
      When you woke up. A date and time as Obsidian writes it (2026-01-05T23:10), or a clock time
      alone (23:10).
    type: [string, "null"]
    pattern: '^([0-9]{4}-[0-9]{2}-[0-9]{2}T)?([01][0-9]|2[0-3]):[0-5][0-9](:[0-5][0-9])?(Z|[+-][0-9]{2}:[0-9]{2})?$'
  nap:
    description: True for a nap.
    type: [boolean, "null"]
  sleep_duration:
    description: >-
      Time asleep, without the time awake in bed. A number of hours, or text such as "7h 40min",
      "45min" or "7:40".
    type: [number, string, "null"]
    minimum: 0
    pattern: '^([0-9]+ ?h( ?[0-9]+ ?m(in)?)?|[0-9]+ ?m(in)?|[0-9]+:[0-5][0-9])$'
  sleep_quality:
    description: >-
      How well you slept, in your own judgement. A number or a word. The measure for it says the
      scale; 1 (low) to 5 (high) when no measure does.
    type: [number, string, "null"]
  sleep_score:
    description: The score an app or a watch gave the sleep, 0 to 100.
    type: [number, "null"]
    minimum: 0
    maximum: 100
  awakenings:
    description: How many times you woke up in between.
    type: [integer, "null"]
    minimum: 0
  sleep_awake:
    description: >-
      Time awake in between. A number of hours, or text such as "7h 40min", "45min" or "7:40".
    type: [number, string, "null"]
    minimum: 0
    pattern: '^([0-9]+ ?h( ?[0-9]+ ?m(in)?)?|[0-9]+ ?m(in)?|[0-9]+:[0-5][0-9])$'
  sleep_light:
    description: >-
      Light sleep. Apple calls it core. A number of hours, or text such as "7h 40min", "45min" or
      "7:40".
    type: [number, string, "null"]
    minimum: 0
    pattern: '^([0-9]+ ?h( ?[0-9]+ ?m(in)?)?|[0-9]+ ?m(in)?|[0-9]+:[0-5][0-9])$'
  sleep_deep:
    description: Deep sleep. A number of hours, or text such as "7h 40min", "45min" or "7:40".
    type: [number, string, "null"]
    minimum: 0
    pattern: '^([0-9]+ ?h( ?[0-9]+ ?m(in)?)?|[0-9]+ ?m(in)?|[0-9]+:[0-5][0-9])$'
  sleep_rem:
    description: REM sleep. A number of hours, or text such as "7h 40min", "45min" or "7:40".
    type: [number, string, "null"]
    minimum: 0
    pattern: '^([0-9]+ ?h( ?[0-9]+ ?m(in)?)?|[0-9]+ ?m(in)?|[0-9]+:[0-5][0-9])$'
  recorded_by:
    description: >-
      What recorded it, such as a watch, a scale or an app. Leave it out when you did.
    type: [string, "null"]
---

# Sleep sessions

One record per stretch of sleep, for people who want more than the daily note holds: naps, the
stages a watch reports, or a few lines on a bad night.

- `date` is the day you woke up, so a night belongs to the day after it.
- `sleep_duration` is time asleep. The time from `sleep_start` to `sleep_end` also has the time
  awake in it.
- A stage length is a watch's estimate. Leave it out when nothing measured it.

HealthKit's and Health Connect's sleep stages map onto the four stage properties. Open
mHealth's sleep episode, which it now marks as replaced by IEEE 1752.1's, has the same outline: a
start, an end, time asleep and time awake.
