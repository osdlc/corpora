---
title: Speed
aliases:
  - Pace
  - Average speed
summary: How fast it went on average, or the speed a treadmill was set to.
property: speed
quantity: speed
value_type: number
unit: m/s
ucum: m/s
alt_unit: km/h
alt_ucum: km/h
alt_factor: 3.6
min: 0
aggregation: mean
direction: higher
derived_from:
  - "[[distance]]"
  - "[[duration]]"
formula: distance / duration
health_connect: SpeedRecord
fit_field: session.enhanced_avg_speed
sources:
  - health-connect-exercise-session
  - garmin-fit-profile
  - ucum
---

# Speed

Pace is the same number the other way up: seconds per kilometre are 1000 divided by the speed. Store
the speed and show the pace.

When both a distance and a duration are logged, work it out from those.
