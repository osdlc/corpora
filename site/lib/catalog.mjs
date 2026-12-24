// What the index and the schema pages show: each package's kind, its types with their fields, and
// how many records it holds. All of it is read from the corpora.
import { readFileSync, realpathSync } from 'node:fs'
import { join } from 'node:path'
import { loadCorpus } from '@osdlc/corpus-schema'
import { slugify } from '@osdlc/corpus-site'
import { inWords } from './shared.mjs'

const isObject = (value) => typeof value === 'object' && value !== null && !Array.isArray(value)

/** The body of a Markdown file with its frontmatter and its first heading cut off. */
export const bodyOf = (text) =>
  text.replace(/^---\n[\s\S]*?\n---\n/, '').replace(/^\s*# .*(\n|$)/, '').trim()

const headingOf = (text) => /^# (.+)$/m.exec(text.replace(/^---\n[\s\S]*?\n---\n/, ''))?.[1]?.trim()

/** The first paragraph of a body, as one line, without a last sentence that leads into a list. */
export const firstParagraph = (body) =>
  body.split(/\n\s*\n/)[0].replace(/\s+/g, ' ').trim().replace(/(?<=[.!?]) (?:(?![.!?] ).)*:$/, '')

/** Types in the order the root file's text names their folders, then the rest by name. */
function inOrder(types, about) {
  const place = (name) => {
    const at = about.search(new RegExp(`\\]\\((?:_schema/)?${name}/`))
    return at === -1 ? about.length : at
  }
  return [...types].sort((a, b) => place(a.name) - place(b.name) || (a.name < b.name ? -1 : 1))
}

function deref(schema, root) {
  let at = schema
  const seen = new Set()
  while (isObject(at) && typeof at.$ref === 'string' && at.$ref.startsWith('#/') && !seen.has(at.$ref)) {
    const { $ref, ...own } = at
    seen.add($ref)
    const found = $ref
      .slice(2)
      .split('/')
      .reduce((node, part) => node?.[part.replace(/~1/g, '/').replace(/~0/g, '~')], root)
    if (!isObject(found)) break
    at = { ...found, ...own }
  }
  return isObject(at) ? at : {}
}

const NAMES = { string: 'text', integer: 'whole number', number: 'number', boolean: 'yes or no', object: 'group of fields' }
const FORMATS = { date: 'date', 'date-time': 'date and time', uri: 'web address', time: 'time' }

/** What a value may be, in a few words, and the values it is picked from when there is a list. */
export function describeValue(schema, root) {
  const at = deref(schema, root)
  const branches = [...(at.oneOf ?? []), ...(at.anyOf ?? [])].map((branch) => deref(branch, root))
  const constants = branches.filter((branch) => branch.const !== undefined && branch.const !== null)
  const values =
    (Array.isArray(at.enum) ? at.enum : constants.map((branch) => branch.const))
      .filter((value) => value !== null)
      .map(String)
  if (values.length > 0) return { type: 'one of', values }
  if (at.const !== undefined) return { type: 'always', values: [String(at.const)] }

  const types = (Array.isArray(at.type) ? at.type : [at.type]).filter((type) => type && type !== 'null')
  if (types.length === 0 && branches.length > 0) {
    const all = branches.map((branch) => describeValue(branch, root))
    const named = [...new Set(all.map((one) => one.type))].filter((type) => type !== 'any value')
    return { type: named.join(' or ') || 'any value', values: all.flatMap((one) => one.values) }
  }
  // One value before a list of them: "text or list of text".
  types.sort((a, b) => Number(a === 'array') - Number(b === 'array'))
  const words = types.map((type) => {
    if (type === 'string') return FORMATS[at.format] ?? NAMES.string
    if (type !== 'array') return NAMES[type] ?? type
    const item = describeValue(at.items ?? {}, root)
    return item.type === 'any value' ? 'list' : `list of ${item.type === 'one of' ? 'values' : item.type}`
  })
  const items = types.includes('array') ? describeValue(at.items ?? {}, root) : { values: [] }
  return { type: words.join(' or ') || 'any value', values: items.values }
}

/** The fields of a type, its own and those it takes from the types it builds on. */
function fieldsOf(type, model, packageOf) {
  const corpusAt = (key) => (key === '' ? model : model.corpora[key])
  const own = type.chain[0]
  return type.fields.map((field) => {
    const declaring = corpusAt(field.declaredBy.corpus)?.types.find((t) => t.name === field.declaredBy.type)
    const root = declaring?.schema ?? type.schema
    const schema = deref(field.schema, root)
    const inherited = field.declaredBy.corpus !== own?.corpus || field.declaredBy.type !== own?.type
    return {
      name: field.name,
      required: field.required,
      description: typeof schema.description === 'string' ? schema.description.trim() : null,
      from: inherited ? { type: field.declaredBy.type, dir: packageOf(field.declaredBy.corpus) } : null,
      ref:
        field.ref === null
          ? null
          : {
              list: field.ref.items,
              targets: (field.ref.targets ?? []).map((target) => ({
                type: target.type,
                dir: packageOf(target.corpus),
              })),
            },
      value: field.ref === null ? describeValue(field.schema, root) : null,
    }
  })
}

/** A schema package holds no records. Research builds on the claims profile, so it has statements. */
export function kindOf(model) {
  if (model.types.every((type) => type.abstract)) return 'schema'
  return model.types.some((type) => type.name === 'statements') ? 'research' : 'data'
}

/** The package of each corpus in a loaded graph, by key: its folder here, or null for one elsewhere. */
function packagesOf(model, dir, packages) {
  const byRoot = new Map(packages.map((pkg) => [pkg.corpus, pkg.dir]))
  const at = new Map([['', dir]])
  for (const [key, corpus] of Object.entries(model.corpora))
    at.set(key, byRoot.get(realpathSync(corpus.root)) ?? null)
  return at
}

/** One entry of the catalog. */
export function describePackage(pkg, packages) {
  const model = loadCorpus(pkg.corpus)
  const places = packagesOf(model, pkg.dir, packages)
  const packageOf = (key) => places.get(key) ?? null
  const root = model.rootFile === null ? '' : readFileSync(join(model.root, model.rootFile), 'utf8')
  const kind = kindOf(model)
  const example = kind === 'schema' && pkg.starter !== null ? loadCorpus(pkg.starter) : null
  const count = (from, name) => from?.records.filter((record) => record.type === name).length ?? 0

  return {
    dir: pkg.dir,
    topic: pkg.topic,
    kind,
    title: headingOf(root) ?? model.name,
    summary: firstParagraph(bodyOf(root)),
    about: bodyOf(root),
    package: pkg.manifest.name,
    version: pkg.manifest.version ?? null,
    license: pkg.manifest.license ?? null,
    // The folder whose records are browsed: the example of a schema package, else the corpus.
    browse: example === null ? pkg.corpus : pkg.starter,
    example: example !== null,
    records: (example ?? model).records.length,
    // For each corpus the browsed one names, by the key it gives it, the package here that holds it.
    corpora: Object.fromEntries(
      [...packagesOf(example ?? model, pkg.dir, packages)].filter(([key, dir]) => key !== '' && dir !== null),
    ),
    types: inOrder(model.types, bodyOf(root)).map((type) => {
      const file = type.schemaFile === null ? null : join(model.root, type.schemaFile)
      return {
        name: type.name,
        slug: slugify(type.name),
        label: inWords(type.name),
        description: type.description?.replace(/\s+/g, ' ').trim() ?? null,
        about: file === null ? '' : bodyOf(readFileSync(file, 'utf8')),
        source: type.schemaFile === null ? null : `${pkg.dir}/${pkg.manifest.corpus}/${type.schemaFile}`,
        count: count(example ?? model, type.name),
        extends: type.chain.slice(1).map((ref) => ({ type: ref.type, dir: packageOf(ref.corpus) })),
        fields: fieldsOf(type, model, packageOf),
      }
    }),
  }
}

/** Every package, in the order of its folder. */
export const readCatalog = (packages) => packages.map((pkg) => describePackage(pkg, packages))
