---
title: Steps in the effort
summary: Steps taken during the effort.
property: step_count
quantity: count
value_type: integer
unit: steps
ucum: "1"
min: 0
aggregation: sum
direction: higher
healthkit: HKQuantityTypeIdentifierStepCount
health_connect: StepsRecord
sources:
  - apple-healthkit-quantity-types
  - health-connect-exercise-session
  - ucum
---

# Steps in the effort

Not `steps`, which in the tracking types is the count for a whole day.
