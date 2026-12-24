// Finds the packages of this repository: every <topic>/<name>/ whose package.json has a `corpus` field.
import { existsSync, globSync, readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')

/** Every package under `root`, by folder: its path from there, its package.json, its corpus and its starter. */
export function findPackages(root = ROOT) {
  return globSync('*/*/package.json', { cwd: root, exclude: ['node_modules', 'dist', 'site'] })
    .map((file) => ({ dir: dirname(file), manifest: JSON.parse(readFileSync(join(root, file), 'utf8')) }))
    .filter(({ manifest }) => typeof manifest.corpus === 'string')
    .map(({ dir, manifest }) => ({
      dir,
      manifest,
      corpus: join(dir, manifest.corpus),
      starter: existsSync(join(root, dir, 'starter')) ? join(dir, 'starter') : null,
    }))
    .sort((a, b) => (a.dir < b.dir ? -1 : 1))
}
