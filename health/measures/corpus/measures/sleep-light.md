---
title: Light sleep
aliases:
  - Core sleep
category: sleep
property: sleep_light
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

# Light sleep

Time in light sleep, as a watch estimates it. Apple calls it core.
