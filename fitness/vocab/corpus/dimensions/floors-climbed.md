---
title: Floors climbed
aliases:
  - Flights
summary: Flights of stairs climbed, or floors on a stair machine.
property: floors_climbed
quantity: count
value_type: number
unit: floors
ucum: "1"
min: 0
aggregation: sum
direction: higher
healthkit: HKQuantityTypeIdentifierFlightsClimbed
health_connect: FloorsClimbedRecord
sources:
  - apple-healthkit-quantity-types
  - health-connect-exercise-session
  - ucum
---

# Floors climbed

A machine and a watch may each count a floor as a different height.
