# @osdlc/corpus-food-nutrients

The nutrients that foods are measured for: 74 records, each with a stable slug, a unit and the
identifiers that other food data uses for it. It is a
[corpus-schema](https://github.com/osdlc/osdlc/blob/main/packages/conformance/corpus-schema/SPEC.md)
corpus. It holds no foods. A food corpus or an app names a nutrient by its slug (`protein`,
`vitamin-b12`) and keeps the amounts itself, so data from different places lines up.

It is a **data** package and works alone. The quotes behind what it says of each nutrient are in a
separate one, [`@osdlc/corpus-food-evidence`](../evidence/), and nothing here needs them.

The package is not published yet.

## What is in it

| Type | Records | Holds |
| --- | --- | --- |
| [`nutrients`](corpus/_schema/nutrients/nutrients.schema.md) | 74 | One nutrient: its names, category, parent, unit, Daily Value and outside identifiers. For 44, what it does, what too little or too much causes, and upper limits by age |
| [`nutrient-categories`](corpus/_schema/nutrient-categories/nutrient-categories.schema.md) | 9 | Energy, macronutrient, carbohydrate component, fatty acid, sterol, vitamin, mineral, amino acid, other |
| [`sources`](corpus/_schema/sources/sources.schema.md) | 45 | Each page or file a value was read from, with its license |

A nutrient is here when one of these holds:

- FDA sets a Daily Value for it, or a US label names it.
- It is an amino acid that USDA's Standard Reference table lists, or cysteine or glutamine, which
  Open Food Facts lists.
- A food record needs it beside those: energy, water, starch, alcohol, caffeine, fluoride, and the
  omega-3 and omega-6 fatty acids.

## What it says about health

`role`, `too_little`, `too_much` and `upper_limits` are our own words for what a page of the NIH Office of
Dietary Supplements or the FDA says. Three things to know when you show them:

- **Show the notes with them.** `too_little_notes`, `too_much_notes` and `upper_limit_notes` hold the limits that
  the source puts on the claim. The upper limit for magnesium, for one, does not count food.
- **It is general information, not medical advice.** The pages are written for the public in the United
  States.
- **`research`** is the web address of the claims and quotes. It works once the research is on `main`.

## Put it in a vault

From the repository root, `pnpm install` and `pnpm run vault`. Then copy the folder `dist/vault/Food nutrients`
to the top of your vault and keep its name, since the links in it use that. It holds 129 notes named by title, such as `Vitamin A`, and no research. To add that,
copy `dist/vault/Food evidence` beside it.

## Use it from another corpus

Name it under `references` in the root file, and point a field at it by id. An `id` reference needs
no copy of the records:

```yaml
references:
  nutrients: "@osdlc/corpus-food-nutrients"
```

```yaml
nutrient: { type: string, x-ref: nutrients/nutrients, x-ref-form: id }
```

## Sources and licenses

The records are ours, under `MIT OR Apache-2.0`. The facts in them come from:

| Source | Gives | License |
| --- | --- | --- |
| USDA Standard Reference 28 documentation | Nutrient numbers | CC0-1.0 |
| USDA Foundation Foods documentation | How energy, carbohydrate, folate and vitamins A and D are counted; calories per gram | CC0-1.0 |
| FDA Daily Value table and Food Labeling Guide | Daily Values; which nutrients a label may name | US public domain |
| NIH Office of Dietary Supplements, 28 fact sheets for consumers | What a vitamin or mineral does, too little, too much, upper limits | US public domain |
| FDA label guides and *Sodium in Your Diet*, 12 pages | The same for fats, carbohydrates, protein, sodium and chloride, where the page says | US public domain |
| Open Food Facts nutrients taxonomy | Its key for each nutrient. Identifiers only, no content | AGPL-3.0 for the file; nothing but the keys is used |

Please credit USDA FoodData Central when you use the nutrient numbers. USDA asks for it and does not
require it.

## What is missing

- **Eleven FoodData Central numbers.** The Standard Reference 28 table does not list added sugars,
  biotin, chloride, chromium, cysteine, glutamine, insoluble fiber, iodine, molybdenum, soluble
  fiber or sugar alcohols, so those records have no `fdc_nutrient_number`. FoodData Central's own
  `nutrient.csv` settles them. The `usda-fdc` builder will read that file.
- **What 30 of the nutrients do.** No page has been read yet for the amino acids, energy, water, alcohol,
  caffeine, starch, and omega-6 and linoleic acid. ALA, EPA and DHA are covered under `omega-3`.
- **What too little causes, for 16 more**, among them protein, fiber, sodium and chloride. The FDA pages do not say.
- **Upper limits for 25 of the 44.** The page sets none, or gives none. Vitamin E has only the adult
  figure.
- **INFOODS tagnames.** The schema has the field and no record fills it. FAO's pages state no terms
  for reusing the list, so it waits until they are known.

## Check it

From the repository root: `pnpm install`, then `pnpm run validate`.
