// What the pages use. It reads no files: Vite bundles a page with what it imports, so a path worked out
// from a module's own address would be wrong there. astro.config.mjs hands the pages the catalog.

const KEY = Symbol.for('osdlc-corpora-site')

/** Keep the catalog, the categories and the entry being built for the pages. */
export const setRunning = (running) => (globalThis[KEY] = running)

export const catalog = () => globalThis[KEY].catalog
/** The categories to show, each with its topics. */
export const categories = () => globalThis[KEY].categories
/** The entry of the corpus being built, or undefined when it is the index. */
export const current = () => globalThis[KEY].entry

export const KINDS = {
  schema: {
    label: 'Schema',
    plural: 'Schemas',
    color: 'purple',
    help: 'Note types to fill in with your own notes, most with a small example.',
  },
  data: {
    label: 'Data',
    plural: 'Data',
    color: 'blue',
    help: 'Records that are the same for everyone, to link to or load into an app.',
  },
  research: {
    label: 'Research',
    plural: 'Research',
    color: 'green',
    help: 'The claims behind the facts in the data, each with the source it rests on.',
  },
}

/** `name_of_field` and `nameOfField` in words. */
export const inWords = (name) => {
  const words = name
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/[_-]+/g, ' ')
    .toLowerCase()
  return words.charAt(0).toUpperCase() + words.slice(1)
}

/**
 * Where the research behind a record is. A record's `research` field is the address on GitHub of a
 * folder of statements. The same statements on this site are the statements page of that corpus,
 * filtered to the record. Null for an address that is none of ours.
 */
export function researchLink(href, record, catalog) {
  const match = /^https:\/\/github\.com\/osdlc\/corpora\/(?:tree|blob)\/[^/]+\/([^/]+\/[^/]+)\/corpus\/statements\/([^/?#]+)\/?$/.exec(href)
  const research = match === null ? undefined : catalog.find((entry) => entry.dir === match[1])
  const statements = research?.types.find((type) => type.name === 'statements')
  const field = statements?.fields.find((f) => f.ref?.targets.some((target) => target.dir === record.dir))
  const prefix = Object.entries(research?.corpora ?? {}).find(([, dir]) => dir === record.dir)?.[0]
  if (field === undefined || prefix === undefined) return null
  const key = `${prefix}:${record.type}/${record.slug}`
  return { dir: research.dir, title: research.title, query: `${field.name}=${encodeURIComponent(key)}` }
}
