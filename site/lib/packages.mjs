// Finds the packages the site shows: every <topic>/<name>/ whose package.json has a `corpus` field.
// Nothing is listed by hand, so a corpus is on the site as soon as its folder is in the repository.
import { existsSync, readdirSync, readFileSync, realpathSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

export const siteRoot = fileURLToPath(new URL('..', import.meta.url))
export const repoRoot = resolve(siteRoot, '..')

/** The folders at the root of the repository that hold no corpora. */
const SKIP = new Set(['docs', 'dist', 'node_modules', 'scripts', 'site'])

const folders = (path) =>
  readdirSync(path, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith('.') && !SKIP.has(entry.name))
    .map((entry) => entry.name)
    .sort()

/** Every corpus package under `root`, by folder. */
export function findPackages(root = repoRoot) {
  return folders(root).flatMap((topic) =>
    folders(join(root, topic)).flatMap((name) => {
      const path = join(root, topic, name)
      const file = join(path, 'package.json')
      if (!existsSync(file)) return []
      const manifest = JSON.parse(readFileSync(file, 'utf8'))
      if (typeof manifest.corpus !== 'string') return []
      const starter = join(path, 'starter')
      return [
        {
          dir: `${topic}/${name}`,
          topic,
          name,
          manifest,
          corpus: realpathSync(join(path, manifest.corpus)),
          // A package of schemas has its example records in starter/.
          starter: existsSync(starter) ? realpathSync(starter) : null,
        },
      ]
    }),
  )
}
