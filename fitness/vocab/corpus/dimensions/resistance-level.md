---
title: Resistance level
aliases:
  - Level
  - Damper setting
summary: The setting on a machine's own scale.
property: resistance_level
quantity: score
value_type: number
min: 0
aggregation: mean
direction: none
fit_field: record.resistance
sources:
  - garmin-fit-profile
---

# Resistance level

Each make has its own scale, so compare it only on the same machine. `power` compares across
machines.
