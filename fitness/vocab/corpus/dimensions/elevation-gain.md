---
title: Elevation gain
aliases:
  - Ascent
  - Climb
summary: The metres climbed, adding up every rise.
property: elevation_gain
quantity: length
value_type: number
unit: m
ucum: m
alt_unit: ft
alt_ucum: "[ft_i]"
alt_factor: 3.28084
min: 0
aggregation: sum
direction: higher
health_connect: ElevationGainedRecord
fit_field: session.total_ascent
sources:
  - health-connect-exercise-session
  - garmin-fit-profile
  - ucum
---

# Elevation gain
