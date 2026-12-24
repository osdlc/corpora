---
title: Volume load
aliases:
  - Tonnage
  - Volume
summary: "The weight moved in all: sets times reps times load."
property: volume_load
quantity: mass
value_type: number
unit: kg
ucum: kg
alt_unit: lb
alt_ucum: "[lb_av]"
alt_factor: 2.204622
min: 0
aggregation: sum
direction: higher
derived_from:
  - "[[sets]]"
  - "[[reps]]"
  - "[[load]]"
formula: sets * reps * load
sources:
  - ucum
---

# Volume load

With two dumbbells, double it. A missing `sets` counts as 1.
