---
title: Energy burned
aliases:
  - Active calories
  - Calories
summary: The energy used in the effort, above what the body uses at rest.
property: energy_burned
quantity: energy
value_type: number
unit: kcal
ucum: kcal
alt_unit: kJ
alt_ucum: kJ
alt_factor: 4.184
min: 0
aggregation: sum
direction: none
healthkit: HKQuantityTypeIdentifierActiveEnergyBurned
health_connect: ActiveCaloriesBurnedRecord
sources:
  - apple-healthkit-quantity-types
  - health-connect-exercise-session
  - garmin-fit-profile
  - ucum
---

# Energy burned

An estimate whichever device gives it. It is active energy, for one effort and not a whole day. Not
named `energy`, which in the tracking types is how energetic someone felt.

A FIT file gives a total, `session.total_calories`, and some devices count energy at rest in it.
