---
x-abstract: true
$schema: https://json-schema.org/draft/2020-12/schema
title: Body measurement
description: One time you weighed or measured yourself.
type: object
properties:
  date:
    description: The day.
    type: [string, "null"]
    format: date
  time:
    description: The clock time, such as 08:05.
    type: [string, "null"]
    pattern: '^([01][0-9]|2[0-3]):[0-5][0-9](:[0-5][0-9])?$'
  weight:
    description: Body weight, in kg unless the measure for it says another unit.
    type: [number, "null"]
    exclusiveMinimum: 0
  height:
    description: Height, in cm unless the measure for it says another unit.
    type: [number, "null"]
    exclusiveMinimum: 0
  body_fat:
    description: Body fat, as a percentage of weight.
    type: [number, "null"]
    minimum: 0
    maximum: 100
  lean_mass:
    description: Body weight without fat, in the same unit as weight.
    type: [number, "null"]
    exclusiveMinimum: 0
  waist:
    description: Around the waist, in cm unless the measure for it says another unit.
    type: [number, "null"]
    exclusiveMinimum: 0
  hips:
    description: Around the hips, in cm unless the measure for it says another unit.
    type: [number, "null"]
    exclusiveMinimum: 0
  chest:
    description: Around the chest, in cm unless the measure for it says another unit.
    type: [number, "null"]
    exclusiveMinimum: 0
  neck:
    description: Around the neck, in cm unless the measure for it says another unit.
    type: [number, "null"]
    exclusiveMinimum: 0
  upper_arm:
    description: Around the upper arm, in cm unless the measure for it says another unit.
    type: [number, "null"]
    exclusiveMinimum: 0
  thigh:
    description: Around the thigh, in cm unless the measure for it says another unit.
    type: [number, "null"]
    exclusiveMinimum: 0
  calf:
    description: Around the calf, in cm unless the measure for it says another unit.
    type: [number, "null"]
    exclusiveMinimum: 0
  recorded_by:
    description: >-
      What recorded it, such as a watch, a scale or an app. Leave it out when you did.
    type: [string, "null"]
---

# Body measurements

One record per time you measured, for people who take more than a weight or do it more than once a
day. For a weight a day, the daily note's `weight` is enough.

A length is in cm and a weight in kg. To use inches or pounds, say so once for each property in a
[measure](https://github.com/osdlc/corpora/blob/main/tracking/profile/corpus/_schema/measures/measures.schema.md).

Blood pressure, heart rate and lab results are not here. They get types of their own later.
