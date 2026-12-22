---
$schema: https://json-schema.org/draft/2020-12/schema
title: Activity kind
description: >-
  One kind of session, such as running or strength training, activity-kinds/<slug>.md. The id is the file name.
type: object
additionalProperties: false
required: [title, summary, category, default_profile, gps_route]
x-id-pattern: "^[a-z0-9]+(-[a-z0-9]+)*$"
properties:
  title:
    description: The name to show.
    type: string
    minLength: 1
  aliases:
    description: Other names people type or log. Obsidian finds the note by these.
    type: array
    minItems: 1
    uniqueItems: true
    items: { type: string, minLength: 1 }
  summary:
    description: One or two sentences that say what it is.
    type: string
    minLength: 1
  category:
    description: The group it is listed under.
    enum: [endurance, strength, mixed, recovery, mind-body, dance, water, snow, sport, combat, multisport, other]
  parent:
    description: The broader kind it is one of, such as running for trail running.
    type: string
    x-ref: activity-kinds
    x-ref-form: id
  default_profile:
    description: How to measure one piece of the session when no exercise says otherwise.
    type: string
    x-ref: measurement-profiles
    x-ref-form: id
  gps_route:
    description: Whether a map of the route is normal.
    type: boolean
  indoor:
    description: true when it is always indoors. Omitted when it is outdoors or can be either.
    const: true
  cadence_counts:
    description: What cadence counts. revolutions are turns of a pedal or a rope.
    enum: [steps, revolutions, strokes]
  healthkit:
    description: The Apple HealthKit workout activity type.
    type: string
    pattern: "^HKWorkoutActivityType[A-Z][A-Za-z]+$"
  healthkit_distance:
    description: The HealthKit quantity type that holds its distance.
    type: string
    pattern: "^HKQuantityTypeIdentifierDistance[A-Z][A-Za-z]+$"
  health_connect:
    description: The Android Health Connect exercise type.
    type: string
    pattern: "^EXERCISE_TYPE_[A-Z_]+$"
  fit_sport:
    description: The sport in a Garmin FIT file.
    type: string
    pattern: "^[a-z_]+$"
  fit_sub_sport:
    description: The sub-sport in a Garmin FIT file.
    type: string
    pattern: "^[a-z0-9_]+$"
  sources:
    description: Where the outside identifiers and labels come from.
    type: array
    minItems: 1
    uniqueItems: true
    items: { type: string, x-ref: sources, x-ref-form: id }
dependentRequired:
  fit_sub_sport: [fit_sport]
---

# Activity kinds

One record per kind of session. A session has a kind whether or not it lists exercises: a run from a
watch is `running`, and a gym visit is `strength`.

- **To export**, use the record's own outside id. When it has none, use its parent's, then the
  parent's parent's. When none has one, use the platform's id for other workouts.
- **To import**, look the id up. Each one is on one record only, so there is one answer. For FIT, look
  up the sport and sub-sport together, then the sport alone.
- `fit_sport` and `fit_sub_sport` are read as a pair. A record with neither takes its parent's pair.
