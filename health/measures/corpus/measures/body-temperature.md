---
title: Body temperature
category: vitals
property: body_temperature
quantity: temperature
value_type: number
unit: C
ucum: Cel
alt_unit: F
alt_ucum: "[degF]"
alt_factor: 1.8
alt_offset: 32
aggregation: last
healthkit: HKQuantityTypeIdentifierBodyTemperature
health_connect: BodyTemperatureRecord
sources:
  - nist-sp-811
  - apple-healthkit
  - android-health-connect
  - ucum
---

# Body temperature

The temperature of the body. Say where it was taken, since the mouth, ear and forehead differ.
