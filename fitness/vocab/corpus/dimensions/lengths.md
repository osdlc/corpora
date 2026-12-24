---
title: Lengths
aliases:
  - Laps
summary: Lengths of the pool swum.
property: lengths
quantity: count
value_type: integer
unit: lengths
ucum: "1"
min: 0
aggregation: sum
direction: higher
fit_field: session.num_active_lengths
sources:
  - garmin-fit-profile
  - ucum
---

# Lengths

One length is one end to the other. Times `pool_length`, it gives the distance.
