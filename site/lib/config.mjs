// The corpus-site config of one package, worked out from its catalog entry. corpus-site takes
// labels, columns and filters from the schemas. What is here is what a schema cannot say.
import { corpusUrl, linkSchemas } from './address.mjs'

const status = {
  values: {
    current: { label: 'Current', color: 'green' },
    superseded: { label: 'Superseded', color: 'neutral' },
    disputed: { label: 'Disputed', color: 'red' },
    open: { label: 'Open', color: 'amber' },
  },
}

/** The three types of the claims profile, which every research corpus here builds on. */
const CLAIMS = {
  statements: (subject) => ({
    blurb: 'One claim, with the evidence it rests on.',
    summary: '{proposition.object}',
    columns: ['title', 'proposition.object', 'strength', 'status'],
    filters: [...subject, 'strength', 'status'],
    fields: {
      status,
      'proposition.object': { label: 'Claim' },
      contributions: { order: 99 },
    },
  }),
  'study-results': () => ({
    blurb: 'What a source says, in its own words.',
    fields: { contributions: { order: 99 } },
  }),
  documents: () => ({ blurb: 'The pages, books and papers that were read.' }),
}

export function siteConfig(entry) {
  const types = {}
  for (const type of entry.types) {
    // A type with no records gets no empty table. Its schema page says what it is.
    // An example does not have such a type at all, and corpus-site refuses a name it does not know.
    if (type.count === 0) {
      if (!entry.example) types[type.name] = { hidden: true }
      continue
    }
    const has = (name) => type.fields.some((field) => field.name === name)
    const fields = {}
    if (has('sort_order')) fields.sort_order = { hidden: true }
    if (has('research')) fields.research = { label: 'Research', format: 'link' }
    // A description is plain text, and its `<slug>` would be read as a tag in Markdown.
    const intro = type.description === null ? {} : { intro: type.description.replace(/</g, '\\<') }
    types[type.name] = { ...intro, fields }

    const claims = entry.kind === 'research' ? CLAIMS[type.name] : undefined
    if (claims !== undefined) {
      const subject = type.fields
        .filter((field) => field.ref !== null && field.from === null && field.ref.targets.some((target) => target.type !== 'statements'))
        .map((field) => field.name)
      const preset = claims(subject)
      types[type.name] = { ...intro, ...preset, fields: { ...preset.fields, ...fields } }
    }
  }
  return {
    title: entry.title,
    description: entry.summary.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1'),
    intro: linkSchemas(entry.about, entry.dir),
    types,
    typeOrder: Object.keys(types),
    corpora: Object.fromEntries(
      Object.entries(entry.corpora).map(([key, dir]) => [key, { href: corpusUrl(dir) }]),
    ),
  }
}
