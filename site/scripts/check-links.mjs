// Fails when a page of the built site links to a page or a file of the site that is not there.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join, posix } from 'node:path'
import { BASE } from '../lib/address.mjs'
import { siteRoot } from '../lib/packages.mjs'

const dist = join(siteRoot, 'dist')
const pages = readdirSync(dist, { recursive: true }).filter((file) => file.endsWith('.html'))
const there = new Map()
const exists = (path) => {
  if (!there.has(path)) {
    const file = join(dist, path)
    there.set(path, existsSync(file) && (!statSync(file).isDirectory() || existsSync(join(file, 'index.html'))))
  }
  return there.get(path)
}

const broken = new Map()
let links = 0
for (const page of pages) {
  const html = readFileSync(join(dist, page), 'utf8')
  const from = `${BASE}${page.split('\\').join('/').replace(/index\.html$/, '')}`
  for (const [, href] of html.matchAll(/\s(?:href|src)="([^"]*)"/g)) {
    if (/^([a-z][a-z0-9+.-]*:|\/\/|#|$)/i.test(href)) continue
    links++
    const path = decodeURIComponent(posix.resolve(from, href.replace(/&amp;/g, '&').split(/[?#]/)[0]))
    const inside = `${path}/`.startsWith(BASE) ? path.slice(BASE.length) : null
    if (inside !== null && exists(inside)) continue
    broken.set(href, [...(broken.get(href) ?? []), page])
  }
}
for (const [href, on] of broken) console.error(`${href} on ${on[0]}${on.length > 1 ? ` and ${on.length - 1} more` : ''}`)
console.log(`${links} links on ${pages.length} pages, ${broken.size} addresses broken`)
if (broken.size > 0) process.exitCode = 1
