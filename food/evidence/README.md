# @osdlc/corpus-food-evidence

The research behind the food data: 125 claims about what 44 nutrients do, what too little or too much
of each causes and how much is too much, each with the words of the page that says so. It is a
[corpus-schema](https://github.com/osdlc/osdlc/blob/main/packages/conformance/corpus-schema/SPEC.md)
corpus built on the claims profile, `@osdlc/corpus-profile-claims`.

It is a **research** package. It points at [`@osdlc/corpus-food-nutrients`](../nutrients/), which does not need
it. Take this one only when you want to see why the data says what it says.

It is general information for the public, not medical advice. The package is not published yet.

## What is in it

| Type | Records | Holds |
| --- | --- | --- |
| [`statements`](corpus/statements/) | 125 | One claim: the nutrient, the field it backs, the value, and the limits the source puts on it |
| [`study-results`](corpus/study-results/) | 125 | The page's own words for one claim, and where on the page they are |
| [`documents`](corpus/documents/) | 40 | Each page, with its date and license |

Each nutrient has a folder: [`statements/iron/`](corpus/statements/iron/) holds a note for what iron does, for
too little, for too much and for its upper limits. The `research` field of a nutrient's record is the
web address of that folder. A statement's value and notes are the same as in the nutrient's record.

## How far to trust it

- **Every claim is `moderate`.** Each rests on one page that a US health agency wrote for the public.
  Such a page sums up studies and is not one itself.
- **The claims are in our words, and the notes keep the source's limits**: who it is about, which form,
  how much, and how sure. Where a page says two things that pull apart, such as calcium and heart
  disease, both are there.
- **An AI agent read the pages and wrote the claims.** The quotes from five pages (biotin, folate, iron,
  magnesium and niacin) were checked against the page a second time, and all matched. The other pages
  were read once. No dietitian or doctor has reviewed any of it.
- **A quote is not always the whole passage.** Sentences between two quotes may be left out.
- **Advice in the United States.** Two pages say that European upper limits are lower, for selenium and
  vitamin B6. The notes give them.

## What is missing

30 nutrients have no claims: the amino acids, energy, water, alcohol, caffeine, starch, omega-6 and
linoleic acid, and ALA, EPA and DHA, which the omega-3 page covers together. Nothing is said of too
much cholesterol, since the FDA page speaks of cholesterol in the blood and not of cholesterol eaten.

## Sources and licenses

The records are ours, under `MIT OR Apache-2.0`. The quotes are from pages in the US public domain:

| Source | Pages | License |
| --- | --- | --- |
| NIH Office of Dietary Supplements, fact sheets for consumers | 28 | [Public domain, when unchanged](https://ods.od.nih.gov/About/Site_Policies.aspx) |
| FDA, Interactive Nutrition Facts Label and *Sodium in Your Diet* | 12 | [Public domain](https://www.fda.gov/about-fda/about-website/website-policies) |

Neither agency endorses this corpus.

## Put it in a vault

From the repository root, `pnpm install` and `pnpm run vault`. Copy `dist/vault/Food nutrients` and
`dist/vault/Food evidence` to the top of your vault and keep their names. Its notes then show under each nutrient's backlinks.

## Check it

From the repository root: `pnpm install`, then `pnpm run validate`.
