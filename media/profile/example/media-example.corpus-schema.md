---
corpus-schema: 0
level: 2
extends:
  media: ../corpus
uses: [media/*]
---

# Media example

A small vault that uses the media types. The works are real, with a few facts about each written by
hand. The logs are made up: nobody watched, read or played these on these days.

- `films/`, `shows/`, `books/`, `games/`, `albums/` and `podcasts/` hold one note per work.
- `logs/` holds one note per time through a work.
- `templates/` holds a blank note for each, for Obsidian's Templates plugin.
- `Media.base` shows the notes as tables in Obsidian Bases.

Three things to look at:

- [Night of the Living Dead](films/Night%20of%20the%20Living%20Dead%20(1968).md) was seen twice, so it
  has two logs. One has no date, since nobody wrote it down.
- [Frankenstein](books/Frankenstein%20(1818).md) was given up on, then finished later.
- [The Twilight Zone](shows/The%20Twilight%20Zone%20(1959).md) is in progress. One of its logs is a single
  episode, and one is a sitting of two.
