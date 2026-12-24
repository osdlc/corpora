---
title: Strokes
summary: Swimming, rowing or paddling strokes taken.
property: stroke_count
quantity: count
value_type: integer
unit: strokes
ucum: "1"
min: 0
aggregation: sum
direction: none
healthkit: HKQuantityTypeIdentifierSwimmingStrokeCount
fit_field: length.total_strokes
sources:
  - apple-healthkit-quantity-types
  - garmin-fit-profile
  - ucum
---

# Strokes

HealthKit has a type for swimming only.
