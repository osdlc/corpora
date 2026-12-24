import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { linkFolders, linkSchemas } from '../lib/address.mjs'
import { describeValue, firstParagraph, readCatalog } from '../lib/catalog.mjs'
import { siteConfig } from '../lib/config.mjs'
import { findPackages } from '../lib/packages.mjs'
import { researchLink } from '../lib/shared.mjs'

/** A repository with one corpus, one schema package and one folder that is neither. */
function repository() {
  const root = mkdtempSync(join(tmpdir(), 'corpora-'))
  const write = (path, text) => {
    mkdirSync(join(root, path, '..'), { recursive: true })
    writeFileSync(join(root, path), text)
  }
  const schema = (title, rest) => `---\n$schema: https://json-schema.org/draft/2020-12/schema\ntitle: ${title}\ntype: object\n${rest}---\n\n# ${title}\n`
  write('docs/x/package.json', '{"corpus": "corpus"}')
  write('garden/tools/package.json', '{"name": "tools"}')
  write('garden/plants/package.json', '{"name": "plants", "version": "0.1.0", "corpus": "corpus"}')
  write('garden/plants/corpus/plants.corpus-schema.md', '---\ncorpus-schema: 0\nlevel: 2\n---\n\n# Plants\n\nWhat grows\nin a [garden](plants/).\n\n- More.\n')
  write('garden/plants/corpus/_schema/plants/plants.schema.md', schema('Plant', 'required: [title]\nproperties:\n  height: { type: number, description: In metres. }\n  title: { type: string }\n'))
  write('garden/plants/corpus/plants/fern.md', '---\ntitle: Fern\nheight: 1\n---\n')
  write('garden/profile/package.json', '{"name": "profile", "corpus": "corpus"}')
  write('garden/profile/corpus/profile.corpus-schema.md', '---\ncorpus-schema: 0\nlevel: 2\n---\n\n# Garden notes\n\nNotes.\n')
  write('garden/profile/corpus/_schema/visits/visits.schema.md', schema('Visit', 'x-abstract: true\nproperties:\n  day: { type: string, format: date }\n'))
  return root
}

test('finds every package with a corpus, and says what kind it is', () => {
  const packages = findPackages(repository())
  assert.deepEqual(packages.map((pkg) => pkg.dir), ['garden/plants', 'garden/profile'])
  const [plants, profile] = readCatalog(packages)
  assert.equal(plants.kind, 'data')
  assert.equal(plants.title, 'Plants')
  assert.equal(plants.types[0].count, 1)
  assert.deepEqual(plants.types[0].fields.map((field) => [field.name, field.required]), [['height', false], ['title', true]])
  assert.equal(profile.kind, 'schema')
  assert.equal(profile.records, 0)
})

test('the config names the corpus and hides a type with no records', () => {
  const [plants, profile] = readCatalog(findPackages(repository())).map(siteConfig)
  assert.equal(plants.description, 'What grows in a garden.')
  assert.equal(plants.types.plants.hidden, undefined)
  assert.equal(profile.types.visits.hidden, true)
})

test('says what a field may hold', () => {
  const say = (schema, root = {}) => describeValue(schema, root)
  assert.deepEqual(say({ type: ['string', 'null'], format: 'date' }), { type: 'date', values: [] })
  assert.deepEqual(say({ enum: ['a', 'b', null] }), { type: 'one of', values: ['a', 'b'] })
  assert.equal(say({ $ref: '#/$defs/names' }, { $defs: { names: { type: ['array', 'string', 'null'], items: { type: 'string' } } } }).type, 'text or list of text')
  assert.equal(say({ type: 'array', items: { type: 'object' } }).type, 'list of group of fields')
  assert.equal(say(true).type, 'any value')
})

test('the summary leaves out a sentence that leads into a list', () => {
  assert.equal(firstParagraph('One.\nTwo. The types of [x](https://a.b/c) are:\n\n- a'), 'One. Two.')
  assert.equal(firstParagraph('Only this:\n\n- a'), 'Only this:')
})

test('links to schema files become links to their pages', () => {
  const to = linkSchemas('[a](_schema/days/days.schema.md) [b](../moods/moods.schema.md) [c](days/one.md)', 'health/profile')
  assert.equal(to, '[a](/corpora/health/profile/schema/days/) [b](/corpora/health/profile/schema/moods/) [c](days/one.md)')
})

test('links to the folder of a type become links to its page', () => {
  const pages = new Map([['equipment', '/corpora/fitness/vocab/equipment/']])
  const to = linkFolders('[a](../equipment/) [b](../other/) [c](../equipment/bar.md)', 'axes/one.md', pages)
  assert.equal(to, '[a](/corpora/fitness/vocab/equipment/) [b](../other/) [c](../equipment/bar.md)')
})

test('the research address of a record becomes the claims about it', () => {
  const catalog = [
    {
      dir: 'food/evidence',
      title: 'Food evidence',
      corpora: { nutrients: 'food/nutrients' },
      types: [{ name: 'statements', fields: [{ name: 'nutrient', ref: { targets: [{ type: 'nutrients', dir: 'food/nutrients' }] } }] }],
    },
  ]
  const record = { dir: 'food/nutrients', type: 'nutrients', slug: 'iron' }
  const at = 'https://github.com/osdlc/corpora/tree/main/food/evidence/corpus/statements/iron'
  assert.deepEqual(researchLink(at, record, catalog), {
    dir: 'food/evidence',
    title: 'Food evidence',
    query: 'nutrient=nutrients%3Anutrients%2Firon',
  })
  assert.equal(researchLink('https://example.org/iron', record, catalog), null)
})
