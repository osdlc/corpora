---
x-abstract: true
$schema: https://json-schema.org/draft/2020-12/schema
title: Measure
description: >-
  What one property means: its unit, its scale, and how to add it up. One note for each thing you
  track.
type: object
properties:
  property:
    description: >-
      The property that holds it in your notes, such as sleep_duration. When it is missing, the
      file name is the property.
    type: [string, "null"]
    minLength: 1
  quantity:
    description: What kind of thing it is.
    enum: [count, mass, length, volume, time, speed, power, rate, energy, temperature, pressure, concentration, ratio, score, category, text, null]
  value_type:
    description: >-
      What a value looks like. boolean is a checkbox, enum is one of values, and time is a clock
      time.
    enum: [integer, number, boolean, enum, string, time, null]
  unit:
    description: The unit the values are in, as you write it, such as kg, lb, h or cups.
    type: [string, "null"]
  ucum:
    description: The UCUM code for the unit, for apps that convert, such as "[lb_av]" for lb.
    type: [string, "null"]
  values:
    description: >-
      The words a value can be, lowest first, such as bad, okay, good. An app can chart them as 1,
      2, 3.
    type: [array, "null"]
    items: { type: [string, number] }
  min:
    description: The lowest value there can be, such as 1 on a 1 to 5 scale.
    type: [number, "null"]
  max:
    description: The highest value there can be.
    type: [number, "null"]
  aggregation:
    description: >-
      How several values become one for a day, a week or a month. Steps add up, a weight takes the
      last.
    enum: [sum, mean, min, max, last, count, none, null]
  direction:
    description: Which way is better, for an app that colors a trend. none when neither is.
    enum: [higher, lower, none, null]
  derived_from:
    description: >-
      The measures it is worked out from, such as height and weight for BMI. Links to their notes.
    type: [array, "null"]
    items: { type: string, x-ref: measures, x-ref-form: wikilink }
  healthkit:
    description: The Apple HealthKit type identifier, such as HKQuantityTypeIdentifierBodyMass.
    type: [string, "null"]
  health_connect:
    description: The Android Health Connect record type, such as WeightRecord.
    type: [string, "null"]
  loinc:
    description: The LOINC code.
    type: [string, "null"]
    pattern: '^[0-9]{1,7}-[0-9]$'
---

# Measures

One record per thing you track. It gives a property its meaning once, so that no other note has to
repeat the unit or the scale:

```yaml
property: weight
unit: lb
quantity: mass
aggregation: last
```

- With this note, `weight: 154` is pounds everywhere in the vault. With no such note, each type
  states the unit it assumes.
- Changing the unit changes the meaning of every value already written. Convert them, or start a
  new property.
- Give the note a name that no other note in your vault has, such as `Daily water`. A link holds the name
  and no folder, so with a second note called `Water` it can land on the wrong one.
- `direction` is only for showing a trend. Leave it out, or say `none`, for a weight.

The fields `quantity`, `value_type`, `values`, `min`, `max`, `aggregation`, `direction` and
`derived_from` are those of `dimensions` in
[the fitness plan](https://github.com/osdlc/osdlc/blob/main/docs/planning/fitness-corpora.md), with
more values in three of the lists, so that a catalog of workout dimensions or of lab tests can build
on this type.
