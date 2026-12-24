---
title: Awake during sleep
category: sleep
property: sleep_awake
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

# Awake during sleep

Time awake between falling asleep and getting up.
