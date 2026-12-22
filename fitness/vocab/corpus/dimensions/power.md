---
title: Average power
aliases:
  - Watts
summary: The average mechanical power put out.
property: power
quantity: power
value_type: number
unit: W
ucum: W
min: 0
aggregation: mean
direction: higher
health_connect: PowerRecord
fit_field: session.avg_power
sources:
  - apple-healthkit-quantity-types
  - health-connect-exercise-session
  - garmin-fit-profile
  - ucum
---

# Average power

HealthKit has a type for each sport, such as `HKQuantityTypeIdentifierCyclingPower` and
`HKQuantityTypeIdentifierRunningPower`.
