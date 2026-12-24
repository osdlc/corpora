---
title: Distance
summary: How far the effort went.
property: distance
quantity: length
value_type: number
unit: m
ucum: m
alt_unit: mi
alt_ucum: "[mi_i]"
alt_factor: 0.0006213712
min: 0
aggregation: sum
direction: none
health_connect: DistanceRecord
fit_field: session.total_distance
sources:
  - health-connect-exercise-session
  - garmin-fit-profile
  - ucum
---

# Distance

HealthKit has a distance type for each kind of activity, so an activity kind names its own in
`healthkit_distance`.
