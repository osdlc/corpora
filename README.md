# corpora

Open schemas and data for tracking your life and keeping what you know: food, fitness, health, media
and more. They are for quantified self communities, for people who keep notes in Obsidian or an app
like it, and for the developers of tracking apps.

Everything here is a [corpus-schema](https://github.com/osdlc/osdlc/blob/main/packages/conformance/corpus-schema/SPEC.md)
corpus: a folder of plain Markdown files with typed frontmatter. You can open it in Obsidian, edit it
by hand, check it with one command, or load it into an app.

## Three kinds of package

| Kind | What you get | How you use it |
| --- | --- | --- |
| **Schemas** | Record types and no records, such as a movie you watched or a book you read | Point your own vault at it and fill in your own notes |
| **Data** | Records that are the same for everyone, such as nutrients or muscles | Link to them from your notes, or load them into an app |
| **Research** | The published claim behind a fact in the data, with its source | Read it to check a fact. Install it only if you want it |

Your own records stay in your own vault or app. Nothing here collects them.

## What is here

| Package | Kind | Holds |
| --- | --- | --- |
| [`food/nutrients`](food/nutrients/) | Data | The 74 nutrients that foods are measured for: a stable slug, a unit, a US Daily Value and outside identifiers for each |
| [`system-cleanup/profile`](system-cleanup/profile/) | Schemas | Record types for a cited record of where tools and apps keep data that can be reclaimed from disk |
| [`system-cleanup/reference`](system-cleanup/reference/) | Research | That record: 68 package managers, build tools, model runtimes, editors and the like. host-cleaner's plugins are built from it |

[docs/plan.md](docs/plan.md) lists what comes next. [docs/layout.md](docs/layout.md) says how a
package is laid out, for anyone adding one.

## Check them

```sh
pnpm install
pnpm run validate
```

## License

Each package names its own license, since data from different places comes under different terms. A
package that says `MIT OR Apache-2.0` is under [LICENSE-MIT](LICENSE-MIT) or
[LICENSE-APACHE](LICENSE-APACHE), whichever you prefer.
