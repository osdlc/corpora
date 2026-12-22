---
title: Resting energy
aliases:
  - Basal energy
  - Resting calories
category: activity
property: resting_energy
quantity: energy
value_type: number
unit: kcal
ucum: kcal
alt_unit: kJ
alt_ucum: kJ
alt_factor: 4.184
min: 0
aggregation: sum
healthkit: HKQuantityTypeIdentifierBasalEnergyBurned
sources:
  - nist-sp-811
  - apple-healthkit
  - ucum
---

# Resting energy

Energy the body burns at rest. Health Connect keeps a rate, `BasalMetabolicRateRecord`, and not an amount.
