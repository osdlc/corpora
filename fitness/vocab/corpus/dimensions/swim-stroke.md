---
title: Swimming stroke
summary: The stroke that was swum.
property: swim_stroke
quantity: category
value_type: enum
values:
  - freestyle
  - backstroke
  - breaststroke
  - butterfly
  - medley
  - drill
  - mixed
aggregation: none
direction: none
fit_field: length.swim_stroke
sources:
  - garmin-fit-profile
---

# Swimming stroke

`medley` is all four in the set order, which FIT files call `im`. The order of the values carries no
meaning.
