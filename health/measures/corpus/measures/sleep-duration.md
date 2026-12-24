---
title: Sleep duration
aliases:
  - Time asleep
category: sleep
property: sleep_duration
quantity: time
value_type: number
unit: h
ucum: h
alt_unit: min
alt_ucum: min
alt_factor: 60
min: 0
aggregation: sum
healthkit: HKCategoryTypeIdentifierSleepAnalysis
health_connect: SleepSessionRecord
sources:
  - apple-healthkit
  - android-health-connect
  - ucum
---

# Sleep duration

Time asleep in a day, naps included, without the time awake in bed.
