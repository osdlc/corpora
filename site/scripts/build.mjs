// Builds the whole site into dist/: the index, then each corpus under its own folder.
import { spawn } from 'node:child_process'
import { rmSync } from 'node:fs'
import { availableParallelism } from 'node:os'
import { join } from 'node:path'
import { siteRoot } from '../lib/packages.mjs'
import { writeCatalog } from '../lib/context.mjs'

const astro = join(siteRoot, 'node_modules/astro/bin/astro.mjs')

const build = (corpus) =>
  new Promise((done, fail) => {
    const started = Date.now()
    const child = spawn(process.execPath, [astro, 'build', '--root', siteRoot], {
      cwd: siteRoot,
      env: { ...process.env, CORPUS: corpus, ASTRO_TELEMETRY_DISABLED: '1' },
    })
    let output = ''
    child.stdout.on('data', (text) => (output += text))
    child.stderr.on('data', (text) => (output += text))
    child.on('close', (code) => {
      if (code !== 0) return fail(new Error(`${corpus || 'the index'} did not build:\n${output}`))
      const pages = /(\d+) page\(s\) built/.exec(output)?.[1] ?? '?'
      const time = ((Date.now() - started) / 1000).toFixed(1)
      console.log(`${corpus || 'index'}: ${pages} pages in ${time} s`)
      done()
    })
  })

rmSync(join(siteRoot, 'dist'), { recursive: true, force: true })
const catalog = writeCatalog()
// The index first: its build empties dist/.
await build('')
// Then the corpora, a few at a time. Each writes only to its own folder.
const waiting = catalog.map((entry) => entry.dir)
const worker = async () => {
  for (let dir = waiting.shift(); dir !== undefined; dir = waiting.shift()) await build(dir)
}
await Promise.all(Array.from({ length: Math.min(4, availableParallelism()) }, worker))
