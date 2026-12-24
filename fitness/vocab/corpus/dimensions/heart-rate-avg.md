---
title: Average heart rate
summary: The average heart rate over the effort.
property: heart_rate_avg
quantity: rate
value_type: number
unit: bpm
ucum: /min
min: 0
aggregation: mean
direction: none
healthkit: HKQuantityTypeIdentifierHeartRate
health_connect: HeartRateRecord
fit_field: session.avg_heart_rate
sources:
  - apple-healthkit-quantity-types
  - health-connect-exercise-session
  - garmin-fit-profile
  - ucum
---

# Average heart rate

The apps keep the separate readings. This is their average.
