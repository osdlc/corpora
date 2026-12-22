---
title: RPE
aliases:
  - Rating of perceived exertion
  - Effort
summary: How hard the effort felt, from 1 to 10.
property: rpe
quantity: score
value_type: number
min: 1
max: 10
aggregation: mean
direction: none
healthkit: HKQuantityTypeIdentifierWorkoutEffortScore
health_connect: ExerciseSegment.rateOfPerceivedExertion
fit_field: session.workout_rpe
sources:
  - helms-2018-rpe
  - apple-healthkit-quantity-types
  - health-connect-exercise-segment
  - garmin-fit-profile
---

# RPE

Two scales share this range. In lifting, 10 means that no more reps were possible, 9 that one was
left and 8 that two were. In cardio and sport it is the general scale, from very light to maximum.

Health Connect's scale starts at 0, for rest. Leave an effort of 0 out.
