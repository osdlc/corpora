# How a package is laid out

For anyone adding a corpus here. [architecture.md](architecture.md) has the overview, and the rules of the
format itself are in the [corpus-schema spec](https://github.com/osdlc/osdlc/blob/main/packages/conformance/corpus-schema/SPEC.md).

## Four layers

Each layer points only to the ones above it, so you can take any layer without those below.

| Layer | Holds | Where it lives |
| --- | --- | --- |
| **Schemas** | The types: which fields a note has and what they mean | With the data they describe. In a package of their own only when people write their own entries |
| **Data** | Records that are the same for everyone | One package per corpus |
| **Research** | The claim behind a fact in the data, and the words that back it | A package of its own, so that nobody has to take it |
| **Distribution** | What people copy or install, made from the three above | Generated. Never edited by hand |

A data record does say where its facts are from: it lists its sources, and gives the web address of
its research. An address breaks nothing when the research is not there. A reference would.

## What kind of package it is

Every package is one of these, and its README says which in its first lines.

| Kind | When | Example |
| --- | --- | --- |
| **Schema with a small example** | People write the entries themselves | `media/profile`, most tracking types |
| **Data** | The entries are the same for everyone | [`food/nutrients`](../food/nutrients/), `fitness/muscles` |
| **Research** | Facts in the data need grounding | [`food/evidence`](../food/evidence/), `fitness/evidence` |

## Two ways to get one

- **The vault drop**, for people who keep notes. One plain folder to copy into a vault, with nothing
  to install. This is the way to show first in a README.
- **The full package**, for apps and for people who check their notes. It is the npm package: the
  records with their schema. Research is another package.

### The vault drop

For a schema package it is the `starter/` folder: a `Start here` note, a blank note to copy for each
type in `templates/`, and a few examples. It is written by hand, since nothing in it is a copy.

For data and research it is generated:

```sh
pnpm run vault          # writes dist/vault/<Title>/ for every data and research package
```

`scripts/vault.mjs` makes these changes, then reads the notes back and fails if a link leads
nowhere:

- **Only notes.** No `package.json`, schemas or tools. A data drop holds no research.
- **File names are titles**, `Vitamin A.md`. The slug stays as the `id` property. `sources` and
  `documents` keep their slug as the file name.
- **References become links**, in properties and in text, whether the record has an id or `[[id]]`. A link carries the path from the top of the
  vault and shows only the name: `[[Food nutrients/Nutrients/Water|Water]]`.
- **Sources become web links**, and `research` one more, at the end of the note.
- **Longer fields and tables move into the text**, where the package asks for it.
- **Nested fields are left out**, since Obsidian cannot show them. The full package has them.

A title becomes a file name like this:

| Case | Rule | Example |
| --- | --- | --- |
| A colon and a space | A dash with spaces | `Iron: too much` is `Iron - too much.md` |
| `/`, `\`, `\|` or another colon | A dash | `Lift/carry` is `Lift-carry.md` |
| `* ? " < > # ^ [ ]`, a dot at either end | Removed | |
| Two types share a title | The first type under `vault.types` keeps it. The other adds its kind | `Energy.md` and `Energy (nutrient category).md` |
| Two records of one type share a title | Both add their id | `Flexor (a).md` and `Flexor (b).md` |

Capitals do not make a name different, since macOS and Windows ignore them. Better still, give every
record a title that no other record in its corpus has.

**Two corpora can use the same name.** Water is a nutrient and a health measure, and Core is a muscle
region and a movement pattern. Obsidian looks for a bare `[[Water]]` in the whole vault and may pick the
wrong one, so no link in a drop is bare. That asks three things:

- **Of people:** put the folder at the top of the vault and keep its name. When a name is in two folders,
  Obsidian's list shows both to pick from as you type `[[`.
- **Of a corpus:** a title that no other corpus has, since the title names the folder. The build stops when
  two are the same.
- **Of a `starter/`**, which is written by hand: names that no other corpus is likely to use, such as
  `Daily water`. Its links stay bare, since a `wikilink` field takes a note's name and no path.

The **research drop** is a second folder to put beside the first. Its notes link to the data's, so each
one shows up under Backlinks in the data's note, and taking the folder away again leaves no broken link.

A package can say how its drop is made, under `vault` in `package.json`. All of it is optional:

| Key | Says |
| --- | --- |
| `types` | The order of the types, for shared titles |
| `sections` | For a type, the fields to show as text or a table, each with its heading |
| `omit` | For a type, the fields to leave out because the text already has them |

## Folders

```text
<topic>/                    food, fitness, health, media, system-cleanup, tracking
  profile/                  schemas that people fill in, with starter/
  <name>/                   data, one folder per corpus: food/nutrients
  evidence/                 research behind the topic's data, when there is any
```

A topic is any subject, and can be new. Its broad category, such as quantified self, is not in the path or
in a name, so that it can change. [`categories.json`](../categories.json) holds it.

Each of those folders is one package:

```text
food/nutrients/
  package.json              "corpus": "corpus"
  README.md                 its kind, how to use it, sources and licenses, what is missing
  CHANGELOG.md
  LICENSE-*                 the license files the package needs
  corpus/
    food-nutrients.corpus-schema.md     the root file
    _schema/<type>/<type>.schema.md     one per type
    <type>/<id>.md                      the records
```

## Names

| Kind | npm name | Example |
| --- | --- | --- |
| Schemas | `@osdlc/corpus-profile-<topic>` | `@osdlc/corpus-profile-system-cleanup` |
| Data | `@osdlc/corpus-<topic>-<name>`, or `@osdlc/corpus-<name>` where the name is clear alone | `@osdlc/corpus-food-nutrients` |
| Research | `@osdlc/corpus-<topic>-evidence` | `@osdlc/corpus-food-evidence` |

A type's name is plural and lowercase: `nutrients`, `nutrient-categories`.

## Records that map to a table and back

Apps will load these into a database, and tools to go both ways are likely later. Nothing here does
that yet. These rules keep it easy:

- **An id is for good.** It never changes and is never given to another thing. It is the key.
- **Fields are flat**: text, a number, a date, true or false, or a list of those. A reference is an id.
- **A list of small rows is allowed** when the thing is a table, such as `upper_limits`. Its rows are
  flat too, so it becomes a table of its own.
- **Nothing an app needs is only in the text.** The body may explain a field. It never holds a fact
  that has no field.
- **A number is a number, in a unit that is stated.** Not `"15 mg"`.

Statements in a research package are the exception. The claims profile nests its evidence.

## Schemas that people fill in

- Every type says `x-abstract: true`, since the package holds no records.
- Require as little as you can. A note with only a title should pass.
- Leave the type open: no `additionalProperties: false`, so people can keep their own fields.
- Use property names and values that Obsidian can show: text, numbers, dates, checkboxes and lists.
  Keep nested objects out of anything a person types.
- A field that points at another note uses `x-ref-form: wikilink`, so it is a link in Obsidian.
- File names are people's own. Do not set an `x-id-pattern`.

## Data

- Ids are slugs, with `x-id-pattern: "^[a-z0-9]+(-[a-z0-9]+)*$"`. The display name goes in `title`, and
  other names in `aliases`, which is Obsidian's own key.
- Types are closed, with `additionalProperties: false`, so a mistyped field is caught.
- A reference uses `x-ref-form: id`. It works across packages with no copy of the other records.
- Units are fixed per field or per record, and written as `g`, `mg`, `ug`, `kg`, `m`, `s`.
- An outside identifier has a field of its own, and is kept as a string.
- Leave out a value that no source states. Say in the README what is missing.
- `research` is the address of the record's folder in the research package:
  `https://github.com/osdlc/corpora/tree/main/<topic>/evidence/corpus/statements/<id>`. Leave it out when
  there is none.

## Research

- Build on the claims profile, `@osdlc/corpus-profile-claims`: a statement, the study results behind
  it, and the documents they are from.
- Research names the data, by id. The data never names the research, except by its web address.
- One statement backs one field of one record. Its `object` is the field's value, word for word. Its
  file is `statements/<record id>/<record id>-<field>.md`.
- Give each statement a `title`, since that is its file name in a vault.
- Keep every limit the source puts on a claim: who it is about, how much, how sure. Leave out what
  has no source.
- Quote word for word, from pages whose license allows it. A longer quote needs a better license.

## Sources

- Data that comes from somewhere has a `sources` type, one record per page or file, with its
  publisher, address, license, the page that states the license, and the date it was read.
  [`food/nutrients`](../food/nutrients/corpus/_schema/sources/sources.schema.md) has one to copy.
- Register a source before you take anything from it.
- A source whose license limits reuse gives identifiers only.
- Share-alike data goes in a package of its own.
- Content from a private repository waits until its owner says that it can be public.

## Adding it to the repository

1. Add the folder. The workspace, the checks, the vault drops, the site and the release all find it there,
   so none of them needs a change.
2. Run `pnpm install`, which adds it to the lockfile, then `pnpm run validate`.
3. For a new topic, name it under a category in [`categories.json`](../categories.json). Add a category if
   none fits, or leave the topic out: the site then shows it under Other.
4. Add a row to the root README, under the same category.

[releasing.md](releasing.md) says what happens to it then, and how to pick a version for a later change.
