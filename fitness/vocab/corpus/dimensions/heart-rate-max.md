---
title: Highest heart rate
summary: The highest heart rate reached in the effort.
property: heart_rate_max
quantity: rate
value_type: number
unit: bpm
ucum: /min
min: 0
aggregation: max
direction: none
healthkit: HKQuantityTypeIdentifierHeartRate
health_connect: HeartRateRecord
fit_field: session.max_heart_rate
sources:
  - apple-healthkit-quantity-types
  - health-connect-exercise-session
  - garmin-fit-profile
  - ucum
---

# Highest heart rate

The peak of one effort, not the highest that a person's heart can reach.
