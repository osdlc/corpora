---
title: Deep sleep
category: sleep
property: sleep_deep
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

# Deep sleep

Time in deep sleep, as a watch estimates it.
