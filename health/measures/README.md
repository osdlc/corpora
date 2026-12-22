# @osdlc/corpus-health-measures

What a person can measure about their body and health: 115 measures, from weight and sleep to LDL
cholesterol. Each has a stable slug, a unit, the factor to the other unit people use, and the names
that Apple HealthKit and Android Health Connect give it. An app that takes its measures from here can
store a weight, a night's sleep and a lab result in the same way.

It holds no one's readings and no normal ranges, and nothing in it is medical advice. The package is
not published yet.

## What is in it

| Type | Records | Holds |
| --- | --- | --- |
| [`measures`](corpus/_schema/measures/measures.schema.md) | 115 | One measure: its names, unit, other unit, how to add it up, and outside names |
| [`panels`](corpus/_schema/panels/panels.schema.md) | 8 | Measures taken together, such as a blood pressure reading or a complete blood count |
| [`sources`](corpus/_schema/sources/sources.schema.md) | 33 | Each page a value was read from, with its license |

By category: 59 lab tests, 16 vitals, 12 for activity, 14 for the body, 5 for sleep, 4 for the cycle,
3 for what someone drinks and 2 for the mind.

To write down readings of your own, use [the health profile](../profile/), whose sleep, mood and body notes
use the same property names, or the daily note in the tracking profile.

The type builds on `measures` in [the tracking profile](../../tracking/profile/). So a record here and a
measure someone writes in their own vault have the same fields, and a field that takes one takes the
other.

## Use it in an app

A table of readings needs a measure, a time and a value:

| measure | at | value |
| --- | --- | --- |
| `weight` | 2026-01-06T07:05 | 69.9 |
| `ldl-cholesterol` | 2026-01-06T08:30 | 110 |

- **Store** the value in `unit`, always. `value_type` says which column type it needs.
- **Convert** for show or entry with `alt = value * alt_factor + alt_offset`.
- **Import** by `healthkit` or `health_connect`. Three things to watch:
  - HealthKit counts a percentage as 0 to 1. Here it is 0 to 100.
  - One Health Connect record can hold several measures. `SleepSessionRecord` and
    `BloodPressureRecord` do.
  - Apple's sleep stages are values of one type, `HKCategoryTypeIdentifierSleepAnalysis`.
- **Roll up** a day, week or month by `aggregation`.
- **Go back to notes** with `property`, the name a daily note uses: `weight: 69.9`.

Every field is text, a number or a list of them, so a record is a row, and each list is a table of
pairs.

## Sources and licenses

The records are ours, under `MIT OR Apache-2.0`. The facts in them come from:

| Source | Gives | License |
| --- | --- | --- |
| CDC, NHANES codebooks (19) | Units and factors for lab tests, body measures and blood pressure | US public domain |
| MedlinePlus medical test pages (6) | What is in each panel | US public domain |
| NIST Special Publication 811 | Factors to pounds, inches, miles and other US units | US public domain |
| NIH Office of Dietary Supplements, NIDDK | The units of vitamin D and of kidney filtration | US public domain |
| NIOSH, a survey of firefighters | Where the tape goes for the chest and the neck | No license stated. The fact only |
| NIAAA | The size of a US standard drink | No license stated. The fact only |
| Apple HealthKit, Android Health Connect | Their names for things. Identifiers only | Apple states none on the pages. Google's content license |
| UCUM | Unit codes. Identifiers only | UCUM license |

Source: CDC, and MedlinePlus, National Library of Medicine. Their material is free on their sites. Using
it here does not mean that they, or the US Government, endorse this package.

Categories, property names, aggregations, aliases and the sentence on each measure are our own work.

## What is missing

- **LOINC codes.** The field is there and no record fills it. [LOINC's license](https://loinc.org/license/)
  allows its codes in a product like this one, on conditions: each code goes with a LOINC name, the
  package carries LOINC's notice, and LOINC is not used to make another standard for identifying
  observations. The owner decides whether to take those on.
- **Normal ranges.** They depend on age, sex and the lab. `nhanes_variable` points at the survey
  results that a research package could take them from.
- **HbA1c in mmol/mol.** The two scales need an equation, and no source here states it.
- **Energy and stress scores.** Every app has its own scale, and no source here defines one.
- **What a workout measures**, such as reps, load and pace. That is the fitness vocabulary.
- **Urine tests, and tests of single conditions**, such as a pregnancy test.

## Check it

From the repository root: `pnpm install`, then `pnpm run validate`.
