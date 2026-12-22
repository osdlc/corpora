---
title: Load
aliases:
  - Weight
  - Resistance
summary: The weight held, worn or set on a machine, without the body's own weight.
property: load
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
health_connect: ExerciseSegment.weight
fit_field: set.weight
sources:
  - health-connect-exercise-segment
  - garmin-fit-profile
  - ucum
---

# Load

- With a barbell it includes the bar.
- With two dumbbells or kettlebells it is the weight of one, as lifters write it. The exercise says
  how many are held, so an app can work out the total.
- On a bodyweight movement it is only what was added, such as a vest or a plate on a belt.
