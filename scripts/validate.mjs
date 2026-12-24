// Checks every corpus here, and the starter/ of the packages that have one, with corpus-schema. A
// warning fails too.
//
//   node scripts/validate.mjs
import { spawnSync } from 'node:child_process'
import { findPackages, ROOT } from './packages.mjs'

const folders = findPackages().flatMap(({ corpus, starter }) => [corpus, starter].filter((folder) => folder !== null))
const { status, error } = spawnSync('corpus-schema', ['validate', '--strict', ...folders], { cwd: ROOT, stdio: 'inherit' })
if (error) throw error
process.exitCode = status ?? 1
