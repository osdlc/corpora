---
title: Duration
aliases:
  - Time
summary: How long the effort lasted, without pauses.
property: duration
quantity: time
value_type: number
unit: s
ucum: s
alt_unit: min
alt_ucum: min
alt_factor: 0.01666667
min: 0
aggregation: sum
direction: none
fit_field: session.total_timer_time
sources:
  - garmin-fit-profile
  - ucum
---

# Duration

Longer is better for a hold and shorter for a race, so the measurement profile says which way is
better.

Health Connect has no field for it: it is a segment's end less its start. In a FIT strength set it
is `set.duration`.
