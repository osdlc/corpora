---
title: "Heart rate variability, RMSSD"
aliases:
  - HRV RMSSD
category: vitals
property: hrv_rmssd
quantity: time
value_type: number
unit: ms
ucum: ms
aggregation: mean
healthkit: HKQuantityTypeIdentifierHeartRateVariabilityRMSSD
health_connect: HeartRateVariabilityRmssdRecord
sources:
  - apple-healthkit
  - android-health-connect
  - ucum
---

# Heart rate variability, RMSSD

How much the time between heartbeats varies, from one beat to the next: the root mean square of the
differences. It does not compare with [SDNN](hrv-sdnn.md), so keep the two apart.
