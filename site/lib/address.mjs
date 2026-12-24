// Where the site is served, and the addresses of its pages.
import { posix } from 'node:path'

/** GitHub Pages serves this repository at https://osdlc.github.io/corpora/. */
export const ORIGIN = process.env.SITE_ORIGIN ?? 'https://osdlc.github.io'
export const BASE = `/${process.env.SITE_BASE ?? 'corpora'}/`.replace(/\/+/g, '/')
export const REPO = 'https://github.com/osdlc/corpora'

export const corpusUrl = (dir) => `${BASE}${dir}/`
export const schemaUrl = (dir, type) => `${corpusUrl(dir)}schema/${type === undefined ? '' : `${type}/`}`
export const sourceUrl = (path) => `${REPO}/tree/main/${path}`

/**
 * The body of a record with its links to a type's folder, such as `../equipment/`, pointing at the
 * page of that type. corpus-site resolves links to files and leaves these as written. `path` is the
 * record's file in its corpus, and `pages` maps each type's folder to its page.
 */
export const linkFolders = (markdown, path, pages) =>
  markdown.replace(/\]\(((?:\.\.?\/)*[a-z0-9-]+\/)\)/g, (link, to) => {
    const page = pages.get(posix.join(posix.dirname(path), to).replace(/\/$/, ''))
    return page === undefined ? link : `](${page})`
  })

/**
 * Markdown with its links to schema files pointing at the pages of those schemas. `dir` is the
 * package that holds the file.
 */
export const linkSchemas = (markdown, dir) =>
  markdown.replace(
    /\]\((?:\.\.?\/)*(?:_schema\/)?([a-z0-9-]+)\/\1\.schema\.md(?:#[^)]*)?\)/g,
    (_, type) => `](${schemaUrl(dir, type)})`,
  )
