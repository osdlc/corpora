// The broad categories the index groups topics by. They are listed in categories.json at the root of
// the repository, and nowhere in a package, so moving a topic to another one changes no address, no
// npm package and no record.
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { repoRoot } from './packages.mjs'

/** Where a topic goes that no category names, so a new corpus shows without being listed. */
const OTHER = { id: 'other', title: 'Other', description: 'Everything that is in no category yet.' }

export const readCategories = (root = repoRoot) => JSON.parse(readFileSync(join(root, 'categories.json'), 'utf8'))

/**
 * The categories that have a topic in `topics`, in the order of the file, each with its topics in the
 * order it lists them. Topics in none come last, under Other.
 */
export function groupTopics(categories, topics) {
  const named = new Set(categories.flatMap((category) => category.topics))
  return [...categories, { ...OTHER, topics: topics.filter((topic) => !named.has(topic)) }]
    .map((category) => ({ ...category, topics: category.topics.filter((topic) => topics.includes(topic)) }))
    .filter((category) => category.topics.length > 0)
}
