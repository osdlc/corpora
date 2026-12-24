// Makes the vault drop of one or more packages: a plain folder of notes to copy into an Obsidian
// vault. docs/layout.md, "The vault drop", has the rules this follows.
//
//   node scripts/vault.mjs                    every data and research package that is not private
//   node scripts/vault.mjs food/nutrients     one package, and those it names
//
// Writes dist/vault/<the corpus's title>/ for each package, then reads the notes back and fails
// when a link does not lead to a note. Links carry the path from the top of the vault, since two
// corpora can each have a note called Water.
import { existsSync, mkdirSync, readFileSync, readdirSync, realpathSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { basename, dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parse, stringify } from 'yaml'
import { findPackages, ROOT } from './packages.mjs'

const OUT = join(ROOT, 'dist/vault')

/** Types whose notes keep their slug as the file name. */
const SLUG_NAMES = new Set(['sources', 'documents'])
const UNITS = { ug: 'mcg' }

/** A title as a file name that Obsidian, macOS, Windows and Linux all take. */
export function fileName(title) {
  return title
    .normalize('NFC')
    .replace(/\s*:\s+/g, ' - ')
    .replace(/[\\/|:]/g, '-')
    .replace(/[*?"<>#^[\]]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/^\.+/, '')
    .replace(/[. ]+$/, '')
}

/**
 * A file name for every record, unique in the corpus whatever the case of its letters. `types` is in
 * order: the first type to use a name keeps it. `taken` holds names already used, in lower case.
 */
export function assignNames(types, taken = new Set()) {
  const names = new Map()
  const used = new Set(taken)
  for (const { name: type, singular, records } of types) {
    const plain = (r) => (SLUG_NAMES.has(type) ? r.id : fileName(r.data.title ?? r.id) || r.id)
    const count = new Map()
    for (const r of records) count.set(plain(r).toLowerCase(), (count.get(plain(r).toLowerCase()) ?? 0) + 1)
    for (const r of records) {
      let name = plain(r)
      if (count.get(name.toLowerCase()) > 1) name = `${name} (${r.id})`
      if (used.has(name.toLowerCase())) name = `${name} (${singular})`
      if (used.has(name.toLowerCase())) throw new Error(`no free file name for ${type}/${r.id}`)
      used.add(name.toLowerCase())
      names.set(`${type}/${r.id}`, name)
    }
  }
  return names
}

/** The links in a note that do not lead to one of `notes`, a set of paths without `.md`. */
export function badLinks(text, notes) {
  const bad = []
  for (const [link, target] of text.matchAll(/\[\[([^\]|#\\]+)[^\]]*\]\]/g)) if (!notes.has(target)) bad.push(link)
  for (const [link, target] of text.matchAll(/\[[^[\]]*\]\(([^)\s]+)\)/g)) if (!/^https?:\/\//.test(target)) bad.push(link)
  return bad
}

function readNote(path) {
  const m = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(readFileSync(path, 'utf8'))
  if (!m) throw new Error(`${path}: no frontmatter`)
  return { data: parse(m[1]) ?? {}, body: m[2].trim() }
}

function markdownFiles(dir) {
  if (!existsSync(dir)) return []
  return readdirSync(dir, { recursive: true }).filter((f) => f.endsWith('.md')).map((f) => join(dir, f)).sort()
}

const loaded = new Map()

/** Reads a package, the packages its root file names under `references`, and names every note. */
function load(dir) {
  dir = realpathSync(dir)
  if (loaded.has(dir)) return loaded.get(dir)
  const pkg = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8'))
  const corpus = join(dir, pkg.corpus)
  const rootFile = readdirSync(corpus).find((f) => f.endsWith('.corpus-schema.md'))
  const root = readNote(join(corpus, rootFile))
  const refs = Object.fromEntries(
    Object.entries(root.data.references ?? {}).map(([prefix, at]) => [
      prefix,
      load(at.startsWith('.') ? resolve(corpus, at) : join(dir, 'node_modules', at)),
    ]),
  )
  const found = readdirSync(join(corpus, '_schema'), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name)
  const config = pkg.vault ?? {}
  const types = [...new Set([...(config.types ?? []), ...found])]
    .map((name) => {
      const schema = readNote(join(corpus, '_schema', name, `${name}.schema.md`)).data
      const records = markdownFiles(join(corpus, name)).map((path) => ({ id: basename(path, '.md'), path, type: name, ...readNote(path) }))
      return { name, schema, singular: (schema.title ?? name).toLowerCase(), records }
    })
    .filter((t) => t.records.length)
  const title = fileName(/^# (.+)$/m.exec(root.body)[1])
  const names = assignNames(types, new Set([title.toLowerCase()]))
  const c = { dir, pkg, corpus, root, refs, types, title, config, names }
  c.byPath = new Map(types.flatMap((t) => t.records.map((r) => [r.path, r])))
  loaded.set(dir, c)
  return c
}

const nameOf = (c, r) => c.names.get(`${r.type}/${r.id}`)
const folderOf = (type) => type[0].toUpperCase() + type.slice(1).replaceAll('-', ' ')
/** Where a record's note is, from the top of the vault, without `.md`. */
const pathOf = (c, r) => `${c.title}/${folderOf(r.type)}/${nameOf(c, r)}`
const wikilink = (c, r, text = nameOf(c, r)) => `[[${pathOf(c, r)}|${text}]]`

/** The record that `[[id]]` means in a note of type `type`: one of the same type, or the only one. */
function byId(c, id, type) {
  const found = c.types.flatMap((t) => t.records.filter((r) => r.id === id))
  return found.find((r) => r.type === type) ?? (found.length === 1 ? found[0] : undefined)
}

/** Points the corpus's links between notes at the drop's notes, and links to its other files at the web. */
function convertLinks(c, text, from) {
  // In a table row, a link's own bar would end the cell.
  const link = (record, label, at) => {
    const inTable = text.slice(text.lastIndexOf('\n', at) + 1).trimStart().startsWith('|')
    const made = wikilink(c, record, label)
    return inTable ? made.replace('|', '\\|') : made
  }
  // Wikilinks and Markdown links in one pass, so that a link made here is not read again.
  return text.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]|\[([^[\]]*)\]\(([^)\s]+)\)/g, (whole, id, idLabel, label, target, at) => {
    if (id) {
      const record = byId(c, id, c.byPath.get(from)?.type)
      if (!record) throw new Error(`${from}: ${whole} names no one record`)
      return link(record, idLabel, at)
    }
    if (/^[a-z][a-z0-9+.-]*:/i.test(target)) return whole
    const path = resolve(dirname(from), decodeURIComponent(target.split('#')[0]))
    const record = c.byPath.get(path)
    if (record) return link(record, label, at)
    if (!existsSync(path)) throw new Error(`${from}: ${whole} leads nowhere`)
    if (statSync(path).isDirectory()) return label
    return `[${label}](https://github.com/osdlc/corpora/blob/main/${relative(ROOT, path)})`
  })
}

/** Finds the record that an `x-ref` names by id. */
function lookUp(c, ref, id) {
  const [prefix, type] = ref.includes('/') ? ref.split('/') : [null, ref]
  const corpus = prefix ? c.refs[prefix] : c
  const record = corpus.types.find((t) => t.name === type)?.records.find((r) => r.id === id)
  if (!record) throw new Error(`${ref}: no record ${id}`)
  return { corpus, record }
}

function note(c, type, r) {
  const sections = c.config.sections?.[type.name] ?? []
  const inBody = new Set([
    'title',
    'research',
    ...sections.flatMap((s) => [s.text, s.notes, s.table]),
    ...(c.config.omit?.[type.name] ?? []),
  ])
  const props = { id: r.id }
  const sources = []
  for (const [key, value] of Object.entries(r.data)) {
    if (inBody.has(key)) continue
    const field = type.schema.properties?.[key] ?? {}
    const ref = field['x-ref'] ?? field.items?.['x-ref']
    const convert = (v) => {
      if (ref && (field['x-ref-form'] ?? field.items?.['x-ref-form']) === 'id') {
        const { corpus, record } = lookUp(c, ref, v)
        if (record.type !== 'sources') return wikilink(corpus, record)
        sources.push(record)
        return record.data.url
      }
      return typeof v === 'string' ? convertLinks(c, v, r.path) : v
    }
    const list = Array.isArray(value)
    // A nested object has no form in Obsidian's properties. The full package has it.
    if ((list ? value : [value]).some((v) => v !== null && typeof v === 'object')) continue
    props[key] = list ? value.map(convert) : convert(value)
  }

  const out = [convertLinks(c, r.body, r.path)]
  for (const s of sections) {
    const lines = []
    if (s.text && r.data[s.text]) lines.push(r.data[s.text])
    if (s.table && r.data[s.table]) {
      const cols = Object.keys(s.columns)
      const cell = (row, k) => (typeof row[k] === 'number' ? `${row[k].toLocaleString('en-US')} ${UNITS[r.data.unit] ?? r.data.unit}` : row[k])
      lines.push(
        [Object.values(s.columns), cols.map(() => '---'), ...r.data[s.table].map((row) => cols.map((k) => cell(row, k)))]
          .map((row) => `| ${row.join(' | ')} |`)
          .join('\n'),
      )
    }
    if (!lines.length) continue
    if (r.data[s.notes]) lines.push(r.data[s.notes].map((n) => `- ${n}`).join('\n'))
    out.push(`## ${s.heading}`, ...lines)
  }
  if (sources.length) out.push('## Sources', sources.map((x) => `- [${x.data.title.replace(/[[\]]/g, '')}](${x.data.url})`).join('\n'))
  if (r.data.research) out.push(`[The research behind this note](${r.data.research})`)
  return `---\n${stringify(props, { lineWidth: 0 })}---\n\n${out.join('\n\n')}\n`
}

function build(c) {
  const dir = join(OUT, c.title)
  rmSync(dir, { recursive: true, force: true })
  const write = (path, text) => {
    mkdirSync(dirname(path), { recursive: true })
    writeFileSync(path, text)
  }
  const rootPath = join(c.corpus, 'root.md')
  const license = c.pkg.license.split(' OR ').map((l) => `[${l}](https://spdx.org/licenses/${l}.html)`).join(' or ')
  write(
    join(dir, `${c.title}.md`),
    `${convertLinks(c, c.root.body, rootPath)}\n\n## This folder\n\nA copy of [\`${c.pkg.name}\`](${c.pkg.homepage}) ${c.pkg.version}, made for a vault. Keep it at the top of the vault under this name, since its links use both. To update it, replace the whole folder. Keep your own notes outside it, and link to these. License: ${license}.\n`,
  )
  for (const type of c.types) for (const r of type.records) write(join(OUT, `${pathOf(c, r)}.md`), note(c, type, r))
  return dir
}

/** Reads the written notes back. `beside` are the drops that `dir` may link into. */
function check(dir, beside) {
  const files = markdownFiles(dir)
  const notes = new Set([...files, ...beside.flatMap(markdownFiles)].map((f) => relative(OUT, f).replaceAll('\\', '/').slice(0, -3)))
  const errors = files.flatMap((f) => badLinks(readFileSync(f, 'utf8'), notes).map((l) => `${relative(OUT, f)}: ${l}`))
  return { files: files.length, errors }
}

if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const named = process.argv.slice(2).map((p) => load(resolve(p)))
  // A package of schemas holds no records. Its starter/ is what people copy.
  const packages = named.length
    ? named
    : findPackages().filter((p) => !p.manifest.private).map((p) => load(join(ROOT, p.dir))).filter((c) => c.types.length)
  const all = [...new Set(packages.flatMap((c) => [c, ...Object.values(c.refs)]))]
  const titles = all.map((c) => c.title.toLowerCase())
  if (new Set(titles).size < all.length) throw new Error('two corpora have the same title, so they would share a folder')
  const dirs = new Map(all.map((c) => [c, build(c)]))
  let failed = false
  for (const [c, dir] of dirs) {
    const { files, errors } = check(dir, Object.values(c.refs).map((r) => dirs.get(r)))
    for (const e of errors) console.error(e)
    failed ||= errors.length > 0
    console.log(`${errors.length ? 'failed' : 'ok'}: ${relative(ROOT, dir)}: ${files} notes`)
  }
  process.exitCode = failed ? 1 : 0
}
