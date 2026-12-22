---
title: Reps
aliases:
  - Repetitions
summary: How many times the movement was completed.
property: reps
quantity: count
value_type: integer
unit: reps
ucum: "1"
min: 0
aggregation: sum
direction: higher
health_connect: ExerciseSegment.repetitions
fit_field: set.repetitions
sources:
  - health-connect-exercise-segment
  - garmin-fit-profile
  - ucum
---

# Reps

For one set. When the two sides are done in turn and `side` is `both`, it counts the reps of each
side.
