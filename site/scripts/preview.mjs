// Serves dist/ as GitHub Pages does, under the site's base, to look at a build.
import { createReadStream, existsSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join, normalize } from 'node:path'
import { BASE } from '../lib/address.mjs'
import { siteRoot } from '../lib/packages.mjs'

const dist = join(siteRoot, 'dist')
const port = Number(process.env.PORT ?? 4321)
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml' }

createServer((request, response) => {
  const path = decodeURIComponent(new URL(request.url, 'http://localhost').pathname)
  if (!path.startsWith(BASE)) return response.writeHead(302, { location: BASE }).end()
  let file = normalize(join(dist, path.slice(BASE.length)))
  if (!file.startsWith(dist)) return response.writeHead(403).end()
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html')
  if (!existsSync(file)) return response.writeHead(404).end('Not found')
  response.writeHead(200, { 'content-type': `${TYPES[extname(file)] ?? 'text/plain'}; charset=utf-8` })
  createReadStream(file).pipe(response)
}).listen(port, 'localhost', () => console.log(`http://localhost:${port}${BASE}`))
