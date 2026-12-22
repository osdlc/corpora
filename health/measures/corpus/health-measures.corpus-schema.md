---
corpus-schema: 0
level: 2
extends:
  tracking: "@osdlc/corpus-profile-tracking"
---

# Health measures

What a person can measure about their body and their health, with one stable slug for each, its unit,
how to convert it, and the names that Apple and Google use for it. It holds no one's readings and no
normal ranges.

- [Measures](measures/): one note per measure, such as [weight](measures/weight.md),
  [resting heart rate](measures/resting-heart-rate.md) or [LDL cholesterol](measures/ldl-cholesterol.md).
- [Panels](panels/): measures that are taken together, such as a
  [complete blood count](panels/complete-blood-count.md).
- [Sources](sources/): where every value came from, and under which license.
