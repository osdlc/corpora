// One config for every part of the site. With CORPUS=food/nutrients it builds that corpus with
// corpus-site, under /corpora/food/nutrients/. Without it, it builds the index at /corpora/.
import vue from '@astrojs/vue'
import { corpusSite, getSite } from '@osdlc/corpus-site'
import { defineConfig } from 'astro/config'
import { BASE, corpusUrl, linkFolders, ORIGIN } from './lib/address.mjs'
import { groupTopics, readCategories } from './lib/categories.mjs'
import { siteConfig } from './lib/config.mjs'
import { catalog, current } from './lib/context.mjs'
import { setRunning } from './lib/shared.mjs'

const entry = current()
const topics = [...new Set(catalog().map((one) => one.topic))]
setRunning({ catalog: catalog(), categories: groupTopics(readCategories(), topics), entry })
const component = (name) => `./src/corpus/components/${name}.astro`

/** Runs after corpusSite has loaded the corpus, and before any page is drawn. */
const folderLinks = {
  name: 'folder-links',
  hooks: {
    'astro:config:setup': () => {
      const site = getSite()
      const pages = new Map(site.types.map((type) => [type.source.dir, type.url]))
      for (const { corpus, record } of site.records())
        if (corpus === '' && record.body !== null) record.body = linkFolders(record.body, record.path, pages)
    },
  },
}

export default defineConfig(
  entry === undefined
    ? { site: ORIGIN, base: BASE, srcDir: './src/index', outDir: './dist' }
    : {
        site: ORIGIN,
        base: corpusUrl(entry.dir),
        srcDir: './src/corpus',
        outDir: `./dist/${entry.dir}`,
        cacheDir: `./node_modules/.astro/${entry.dir}`,
        integrations: [
          vue(),
          corpusSite({
            root: entry.browse,
            config: siteConfig(entry),
            customCss: ['./src/site.css'],
            components: Object.fromEntries(
              ['Home', 'Sidebar', 'Footer', 'FieldValue'].map((name) => [name, component(name)]),
            ),
          }),
          folderLinks,
        ],
      },
)
