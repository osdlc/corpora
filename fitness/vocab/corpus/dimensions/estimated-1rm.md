---
title: Estimated one-rep max
aliases:
  - e1RM
  - Estimated 1RM
summary: The most that could be lifted once, worked out from a set of more reps.
property: estimated_1rm
quantity: mass
value_type: number
unit: kg
ucum: kg
alt_unit: lb
alt_ucum: "[lb_av]"
alt_factor: 2.204622
min: 0
aggregation: max
direction: higher
derived_from:
  - "[[load]]"
  - "[[reps]]"
formula: load * (1 + reps / 30)
sources:
  - reynolds-2006-1rm
  - ucum
---

# Estimated one-rep max

The formula is Epley's, rounded as it is usually written (his factor is 0.033). It is one of
several, and its author meant it for sets of up to 10 reps. At one rep, use the load itself.
