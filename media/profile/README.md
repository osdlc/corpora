# @osdlc/corpus-profile-media

Record types for a personal log of films, shows, books, games, albums and podcasts. You keep plain
Markdown notes, in Obsidian or any editor, and one command checks that they are filled in the same
way. An app that reads one person's log can then read anyone's.

It holds types and no titles. You add the works you care about yourself.

## The idea

The work is one note. Each time through it is another.

```text
films/Night of the Living Dead (1968).md         the film: title, year, director, ids
logs/2026-10-31 Night of the Living Dead.md      one viewing: date, rating, who with, your notes
```

So a film you see again keeps both dates, both ratings and both reviews. Many tools keep only the
last. If you do not want that much detail, keep the works alone: each has a `status`, a `rating` and
a `last` date of its own.

## The types

| Folder | Builds on | One note is |
| --- | --- | --- |
| [`films`](corpus/_schema/films/films.schema.md) | `works` | A film |
| [`shows`](corpus/_schema/shows/shows.schema.md) | `works` | A series. Seasons and episodes go in the log |
| [`books`](corpus/_schema/books/books.schema.md) | `works` | A book, with the edition you have |
| [`games`](corpus/_schema/games/games.schema.md) | `works` | A video game |
| [`albums`](corpus/_schema/albums/albums.schema.md) | `works` | An album |
| [`podcasts`](corpus/_schema/podcasts/podcasts.schema.md) | `works` | A podcast. Episodes go in the log |
| [`logs`](corpus/_schema/logs/logs.schema.md) | (its own) | One viewing, read, playthrough or listen of any of these |
| [`works`](corpus/_schema/works/works.schema.md) | (its own) | What they all share. Build your own type on it for anything else |

Films, shows and books come first: they are what people log most formally elsewhere, and their fields
were checked against what the main trackers import and export. Games, albums and podcasts are
lighter, and were checked only against what the Media DB plugin writes, or not at all for podcasts.

## Start in Obsidian

Nothing to install:

1. Download this repository (**Code**, then **Download ZIP**) and copy the folder `media/profile/starter`
   into your vault. Call it `Media`, or anything you like.
2. Open [`Start here`](starter/Start%20here.md) in it.

It holds a blank note for each type, three filled-in examples with their logs, and `Media.base` with tables
for Obsidian Bases.

## Fill one in

A work goes in the folder for its kind. This is `films/Night of the Living Dead (1968).md`, and only
`title` is required:

```yaml
---
title: Night of the Living Dead
year: 1968
director: [George A. Romero]
imdb_id: tt0063350
---
```

A log goes in `logs/`. This is `logs/2026-10-31 Night of the Living Dead.md`. Only `work` is required, and it
is the work's file name as a link, in quotes:

```yaml
---
work: "[[Night of the Living Dead (1968)]]"
date: 2026-10-31
rating: 9
repeat: true
medium: cinema
---

Better in a full room.
```

## Check your notes

This part is optional, and needs [Node.js](https://nodejs.org). It finds a mistyped date or a link to a
film that is not there. The folder that holds your notes needs a root file, such as
`my-media.corpus-schema.md`, that says where the types are:

```yaml
---
corpus-schema: 0
level: 2
extends:
  media: "@osdlc/corpus-profile-media"
uses: [media/*]
---
```

The starter has one already. That name finds the package where npm installed it. To install nothing, copy
this package's `corpus/` folder to sit beside your notes and name it by path, as the starter does:
`media: ../corpus`. Then, in the folder of notes, run:

```sh
npx @osdlc/corpus-schema validate --strict .
```

It names each file and field that is wrong.

## Rules worth knowing

- **Ratings** run from 0.5 to 10 in half points. Five stars is 10, and half a star is 1. Not rated is
  empty, never 0.
- **Dates** are `YYYY-MM-DD`, the form Obsidian uses. If you know only the year, leave `date` empty and say
  so in the note.
- **Empty fields** are fine anywhere but `title` and `work`, so a template can list them all.
- **Names** are plain text: `director: [George A. Romero]`. A link such as `"[[George A. Romero]]"`
  passes the check only when your notes have a file at that path.
- **Your own fields** are welcome. The types are open, so nothing stops a misspelled field either.
  To catch those, write your own `films` type with `x-extends: media/films` and
  `additionalProperties: false`, and name the types you still take as they are in `uses`, one by one.
- **File names** of works must differ from each other. `Title (Year)` nearly always does it.

## Ids and other people's databases

A work can carry its ids at Wikidata, IMDb, TMDB, TheTVDB, Open Library, Goodreads, MusicBrainz, Steam
and IGDB. An id lets an app look the work up. It is not a copy of that database, and this package
holds no data from any of them. If you fill notes from one of them, its terms apply to you:

- Wikidata's data is [CC0](https://www.wikidata.org/wiki/Wikidata:Licensing), and so is
  [most of MusicBrainz](https://musicbrainz.org/doc/About).
- IMDb's downloads are for [personal and non-commercial use](https://data.imdb.com/non-commercial-datasets).
- TMDB is free for [non-commercial use with attribution](https://developer.themoviedb.org/docs/faq).

Fill in `wikidata_id` if you fill in only one. It is free to reuse, and Wikidata links to the others.

## With plugins and trackers you already use

[Plugins and trackers](docs/plugins-and-trackers.md) says which settings make the Media DB and Book Search
plugins write notes that pass, and how the columns of Letterboxd, Goodreads, StoryGraph, Trakt and
Simkl map to these fields.

## Not covered

- Reading sessions, such as pages read each day. A log is one time through.
- Single songs. A scrobbling service counts those better.
- People, studios and publishers as notes of their own.
- Seasons and episodes as notes of their own.
