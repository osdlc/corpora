# How a package is laid out

For anyone adding a corpus here. The rules of the format itself are in the
[corpus-schema spec](https://github.com/osdlc/osdlc/blob/main/packages/conformance/corpus-schema/SPEC.md).

## Folders

```text
<topic>/                    food, media, system-cleanup
  profile/                  schemas only, when the topic has them
  <name>/                   data, one folder per corpus: food/nutrients
  evidence/                 research behind the topic's data, when there is any
```

Each of those folders is one package:

```text
food/nutrients/
  package.json              "corpus": "corpus"
  README.md                 what it holds, how to use it, sources and licenses, what is missing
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
| Research | `@osdlc/corpus-<topic>-evidence` | |

A type's name is plural and lowercase: `nutrients`, `nutrient-categories`.

## Schemas that people fill in

- Every type says `x-abstract: true`, since the package holds no records.
- Require as little as you can. A note with only a title should pass.
- Leave the type open: no `additionalProperties: false`, so people can keep their own fields.
- Use property names and values that Obsidian can show: text, numbers, dates, checkboxes and lists.
  Keep nested objects out of anything a person types.
- A field that points at another note uses `x-ref-form: wikilink`, so it is a link in Obsidian.
- File names are people's own. Do not set an `x-id-pattern`.

## Data

- Ids are slugs, with `x-id-pattern: "^[a-z0-9]+(-[a-z0-9]+)*$"`. The display name goes in `title`.
  An id never changes and is never given to another thing.
- Types are closed, with `additionalProperties: false`, so a mistyped field is caught.
- A reference uses `x-ref-form: id`. It works across packages with no copy of the other records.
- Units are fixed per field or per record, and written as `g`, `mg`, `ug`, `kg`, `m`, `s`.
- An outside identifier has a field of its own, and is kept as a string.
- Leave out a value that no source states. Say in the README what is missing.

## Research

- Build on the claims profile, `@osdlc/corpus-profile-claims`: a statement, the study results behind
  it, and the documents they are from.
- Research names the data. The data never names the research, so each can be installed alone.

## Sources

- Data that comes from somewhere has a `sources` type, one record per page or file, with its
  publisher, address, license, the page that states the license, and the date it was read.
  [`food/nutrients`](../food/nutrients/corpus/_schema/sources/sources.schema.md) has one to copy.
- Register a source before you take anything from it.
- A source whose license limits reuse gives identifiers only.
- Share-alike data goes in a package of its own.
- Content from a private repository waits until its owner says that it can be public.

## Adding it to the repository

1. Add the folder to `pnpm-workspace.yaml`, and its `corpus` to the `validate` script in
   `package.json`.
2. Run `pnpm install --lockfile-only`, then `pnpm run validate`.
3. Add a row to the table in the root README.
