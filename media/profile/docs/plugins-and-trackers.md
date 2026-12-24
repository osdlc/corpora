# Plugins and trackers

How the media types line up with the tools people already use, and why the fields are what they are.
Read on 2026-12-22. The plugins' source and the trackers' pages are the evidence, linked below.

## What we found

- **Tools agree on the facts.** Title, year, genres, people, a cover and an outside id are in nearly
  all of them. So the names here follow the
  [Media DB plugin](https://github.com/mProjectsCode/obsidian-media-db-plugin), which covers most kinds of
  media: `title`, `year`, `genres`, `image`, `url`, `director`, `writer`, `actors`, `author`, `pages`,
  `isbn`, `isbn13`, `episodes`, `developers`, `publishers`, `artists`.
- **They differ on repeats.** Media DB keeps `watched` and `lastWatched` on the film, so a second viewing
  replaces the first. [Reel](https://community.obsidian.md/plugins/reel) keeps a list of viewings inside
  the film's note. Letterboxd and Trakt keep each viewing as an entry of its own, and that is what
  `logs` does.
- **One note per viewing suits Obsidian.** Its properties
  [cannot show nested values](https://obsidian.md/help/properties), so a list of viewings, each with a date
  and a rating, is unreadable there.
  [One person's attempt](https://forum.obsidian.md/t/dataview-or-dvjs-or-datacore-list-of-watched-films-by-date-incl-multiple-watches/114634)
  to list every viewing by date from inside the film's note shows the trouble.
- **Half points out of ten hold everyone's ratings.** Half stars and quarter stars out of five both fit
  with nothing lost.

## Media DB

Out of the box its notes fail the check, because each has an `id`. In a corpus, `id` must be the file name.
Change that under the plugin's property mappings and its notes pass:

| Kind | Property | Set it to |
| --- | --- | --- |
| Movie, series | `id` | Remap to `imdb_id` if you search OMDb, or `tmdb_id` if you search TMDB |
| Game | `id` | Remap to `steam_id` if you search Steam, else remove |
| Book | `id` | Remove. The Open Library page is still in `url` |
| Music release | `id` | Remap to `musicbrainz_id` |
| Music release | `rating` | Remove. It is the public's rating, and 0 when there is none |

- Mappings are per kind, not per source. Use one source for each kind.
- Leave the wikilink option off for people and genres. A link to a note that does not exist fails.
- Set the folder for each kind to `films`, `shows`, `books`, `games` or `albums`. The file name it
  uses for most kinds, `{{ title }} ({{ year }})`, is the one suggested here.
- It writes `year: unknown` when it has none. Delete that value.
- Its own `watched`, `lastWatched` and `personalRating` do no harm. The fields here that match are `status`,
  `last` and `rating`.

This was checked by running the plugin's own code for each kind on made-up values, with these mappings,
and validating the notes. It was not checked inside Obsidian.

## Book Search

[Book Search](https://github.com/anpigon/obsidian-book-search-plugin) writes whatever its template says. Use
this as the frontmatter:

```yaml
---
title: "{{title}}"
year: {{firstPublishYear}}
author: [{{author}}]
publisher: "{{publisher}}"
pages: {{totalPage}}
isbn: "{{isbn10}}"
isbn13: "{{isbn13}}"
image: {{coverUrl}}
status: planned
rating:
last:
---
```

Set its file name to `{{title}} ({{firstPublishYear}})`, and its folder to `books`. This template was written from
the plugin's list of variables and has not been run. `firstPublishYear` comes only from Open Library, the
plugin's default source.

## Trackers

An import makes one work for each title, and one log for each dated row.

| Here | Letterboxd | Goodreads | StoryGraph | Trakt | Simkl |
| --- | --- | --- | --- | --- | --- |
| `title` | Title | Title | Title | title | title |
| `year` | Year | Original Publication Year | | year | year |
| `director`, `author` | Directors | Author, Additional Authors | Authors | | |
| ids | imdbID, tmdbID, LetterboxdURI | Book Id, ISBN, ISBN13 | ISBN/UID | ids: imdb, tmdb, tvdb | ids: imdb, tmdb, tvdb |
| `status` | | Exclusive Shelf | Read Status | | status |
| log `date` | WatchedDate | Date Read | Dates Read, second date | watched_at | watched_at |
| log `started` | | | Dates Read, first date | | |
| log `ended_at` | | | | watched_at | watched_at |
| log `season`, `episode` | | | | season, number | seasons, episodes |
| `rating` | Rating × 2, or Rating10 | My Rating × 2 | Star Rating × 2 | not checked | rating |
| log `repeat` | Rewatch | from Read Count | from Read Count | | is_rewatch |
| log `medium` | | Binding | Format | | |
| `tags` | Tags | Bookshelves | Tags | | |
| the log's text | Review | My Review | Review | | memo |

| Status here | Goodreads | StoryGraph | Simkl |
| --- | --- | --- | --- |
| `planned` | to-read | to-read | plantowatch |
| `in-progress` | currently-reading | currently reading | watching |
| `paused` | | | hold |
| `finished` | read | read | completed |
| `abandoned` | did-not-finish | did-not-finish | dropped |

What to watch for:

- A Goodreads rating of 0 means not rated. Leave `rating` empty.
- Goodreads has one Date Read for a book however often you read it, so earlier reads have no date.
- Trakt and Simkl give the time in UTC. Turn it into your own time before you take the day for `date`.
- StoryGraph writes dates as `2026/05/21-2026/05/25`, with commas between reads.
- Going the other way, Letterboxd takes one row per log with a date, `Rating10` as a whole number, and
  `Rewatch` as true. Round a half point such as 8.5 yourself.

Sources: [Letterboxd's import format](https://letterboxd.com/about/importing-data/), a reader's
[list of the Goodreads columns](https://www.goodreads.com/topic/show/22566592-what-s-in-an-export-file?page=1),
[the columns the StoryGraph accepts](https://thestorygraph.freshdesk.com/support/solutions/articles/79000146300-bulk-import-template)
and [a sample of its export](https://github.com/Mozzo1000/booklogr/issues/108), a
[Trakt export tool](https://pypi.org/project/traktexport/0.1.3/), and
[Simkl's API](https://api.simkl.org/api-reference/simkl/add-to-history). There is no importer here: the
tables are for whoever writes one.
