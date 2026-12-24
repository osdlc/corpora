// The catalog on disk, and the package a build is for. scripts/build.mjs writes the catalog
// once, so that each build does not load every corpus again.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { readCatalog } from './catalog.mjs'
import { findPackages, siteRoot } from './packages.mjs'

const file = join(siteRoot, '.generated/catalog.json')

export function writeCatalog() {
  const catalog = readCatalog(findPackages())
  mkdirSync(join(siteRoot, '.generated'), { recursive: true })
  writeFileSync(file, JSON.stringify(catalog))
  return catalog
}

export const catalog = () => (existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : writeCatalog())

/** The package a build is for, from the CORPUS variable, or undefined when it builds the index. */
export const current = () => {
  const dir = process.env.CORPUS
  if (dir === undefined || dir === '') return undefined
  const entry = catalog().find((one) => one.dir === dir)
  if (entry === undefined)
    throw new Error(`CORPUS=${dir} is no corpus. There are: ${catalog().map((one) => one.dir).join(', ')}`)
  return entry
}
