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
| **Schema with a small example** | Note types to fill in yourself, such as a movie you watched | Copy its starter folder and write your own notes |
| **Data** | Records that are the same for everyone, such as nutrients or muscles | Link to them from your notes, or load them into an app |
| **Research** | The published claim behind a fact in the data, with its source | Read it to check a fact. Take it only if you want it |

Your own records stay in your own vault or app. Nothing here collects them.

## Two ways to use one

**In your vault.** Take the vault drop: one plain folder of notes, with readable names and links that
Obsidian follows. There is nothing to install. For now you make it yourself, which needs
[Node.js](https://nodejs.org) 24 and [pnpm](https://pnpm.io):

```sh
pnpm install
pnpm run vault
```

Then copy `dist/vault/Food nutrients` to the top of your vault, and keep its name, since the links in it
use that. Add `dist/vault/Food evidence` beside it only if you
want the research. It then shows up under each nutrient's backlinks.

**In an app, or to check your own notes.** Take the full package: the records with their schema. Each
release is on npm, with a git tag and release notes here. [docs/releasing.md](docs/releasing.md) says what a
version number promises.

## What is here

| Package | Kind | Holds |
| --- | --- | --- |
| [`food/nutrients`](food/nutrients/) | Data | The 74 nutrients that foods are measured for: a stable slug, a unit, a US Daily Value and outside identifiers, and for 44 of them what they do and what too little or too much causes |
| [`food/evidence`](food/evidence/) | Research | The 125 claims behind that, each with the words of an NIH or FDA page |
| [`tracking/profile`](tracking/profile/) | Schema | Daily notes, habits, and measures, which say what a number in your notes means |
| [`health/profile`](health/profile/) | Schema | Notes for sleep, moods and body measurements |
| [`health/measures`](health/measures/) | Data | 115 things a person can measure about their health, each with a stable slug, its units and its name at Apple and Google, and 8 panels that group them |
| [`fitness/muscles`](fitness/muscles/) | Data | 250 muscles, and the groups that people train and log them by |
| [`fitness/evidence`](fitness/evidence/) | Research | The 677 claims behind the muscles, with the words of a book or paper |
| [`fitness/vocab`](fitness/vocab/) | Data | What a workout can measure, 132 kinds of activity, 117 kinds of equipment and more |
| [`media/profile`](media/profile/) | Schema | Films, shows, books, games, albums and podcasts, and a log of each time through one |
| [`system-cleanup/profile`](system-cleanup/profile/) | Schema | Record types for a cited record of where tools and apps keep data that can be reclaimed from disk |
| [`system-cleanup/reference`](system-cleanup/reference/) | Research | That record: 68 package managers, build tools, model runtimes, editors and the like. host-cleaner's plugins are built from it |

All of them can be browsed at <https://osdlc.github.io/corpora/>. [docs/plan.md](docs/plan.md) lists what
comes next. [docs/layout.md](docs/layout.md) says how a package is laid out, for anyone adding one, and
[docs/releasing.md](docs/releasing.md) how one is versioned and released.

## Check them

```sh
pnpm install
pnpm run validate
```

## License

Each package names its own license, since data from different places comes under different terms. A
package that says `MIT OR Apache-2.0` is under [LICENSE-MIT](LICENSE-MIT) or
[LICENSE-APACHE](LICENSE-APACHE), whichever you prefer.
