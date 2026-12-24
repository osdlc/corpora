---
title: Average cadence
aliases:
  - Stroke rate
  - Turnover
summary: Steps, pedal turns or strokes in a minute.
property: cadence
quantity: rate
value_type: number
unit: /min
ucum: /min
min: 0
aggregation: mean
direction: none
fit_field: session.avg_cadence
sources:
  - health-connect-exercise-session
  - garmin-fit-profile
  - ucum
---

# Average cadence

An activity kind says which of the three it counts, in `cadence_counts`. Steps count both feet and
pedal turns count one leg.

Some devices store running cadence for one foot. FIT files do, so double theirs. Health Connect
keeps steps and pedal turns apart, in `StepsCadenceRecord` and `CyclingPedalingCadenceRecord`.
