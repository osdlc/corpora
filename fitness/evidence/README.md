# @osdlc/corpus-fitness-evidence

The research behind the fitness data: each claim about a muscle, and the words in a book or paper
that back it. It is a
[corpus-schema](https://github.com/osdlc/osdlc/blob/main/packages/conformance/corpus-schema/SPEC.md)
corpus built on the claims profile, `@osdlc/corpus-profile-claims`.

It points at [`@osdlc/corpus-muscles`](../muscles). That package does not need this one, so install
this only when you want to see why a value is what it is.

The package is not published yet.

## What is in it

| Type | Records | Holds |
| --- | --- | --- |
| [`statements`](corpus/statements) | 677 | One claim: the muscle, the field, the value, how strong the evidence is |
| [`study-results`](corpus/study-results) | 641 | One quote, or what Uberon says of one muscle, with where it is |
| [`documents`](corpus/documents) | 9 | Gray's Anatomy (1918), seven papers, and Uberon |
| [`methods`](corpus/methods) | 3 | How each kind of source was read |

Each muscle has a folder: [`statements/soleus/`](corpus/statements/soleus) holds a note for where it
starts, where it ends, its nerves and its actions. The `research` field on a muscle's record is the
web address of that folder.

A statement adds three fields to the claims profile's own: `muscle`, the muscle's id; `field`, the
field of its record that the claim backs; and `status`, whether the claim still holds.

## How far to trust it

- **No claim is rated `strong`.** 673 are `moderate`: one textbook or one paper says so. Four are
  `weak`: the nerve and the actions of the hamstring part of the adductor magnus, and one claim each
  on the inner and outer intercostals.
- **Most of it rests on one book from 1918.** Where Uberon names the same bone or nerve, that is
  added as weak support.
- **The quotes were read from a machine-made text of the scanned book, by an AI agent.** Misread
  letters were mended. A random 18 quotes were looked up in that text by a phrase from each, and all
  18 were there. The page numbers were not part of that check, and no anatomist has reviewed the
  claims.

## Sources and licenses

The records are ours, under `MIT OR Apache-2.0`. The quotes are not:

| Source | License |
| --- | --- |
| Gray's Anatomy, 20th edition, 1918 | US public domain |
| Seven papers | Their own. Each is quoted in a sentence or less, with its DOI |
| Uberon, release 2026-11-05 | CC BY 3.0 |

## Check it

From the repository root: `pnpm install`, then `pnpm run validate`.
