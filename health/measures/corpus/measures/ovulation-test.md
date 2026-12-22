---
title: Ovulation test
category: cycle
property: ovulation_test
quantity: category
value_type: enum
values:
  - inconclusive
  - negative
  - high
  - positive
aggregation: "none"
healthkit: HKCategoryTypeIdentifierOvulationTestResult
health_connect: OvulationTestRecord
sources:
  - apple-healthkit
  - android-health-connect
---

# Ovulation test

The result of a home ovulation test. `high` is a rise in estrogen, and `positive` is the surge in luteinizing
hormone. `inconclusive` has no place in the order.
