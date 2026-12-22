---
title: Success rate
aliases:
  - Accuracy
  - Percentage
summary: The share of attempts that succeeded.
property: success_rate
quantity: ratio
value_type: number
unit: "%"
ucum: "%"
min: 0
max: 100
aggregation: none
direction: higher
derived_from:
  - "[[attempts]]"
  - "[[successes]]"
formula: 100 * successes / attempts
sources:
  - ucum
---

# Success rate

Add up the attempts and the successes first, then divide. An average of the rates is wrong when the
attempts differ.
