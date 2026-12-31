import { createReadStream, existsSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join, normalize } from 'node:path'

const root = new URL('../dist', import.meta.url).pathname
const port = Number(process.env.PORT || 4173)

const types = {
  '.css': 'text/css',
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
}

createServer((req, res) => {
  const url = new URL(req.url || '/', `http://127.0.0.1:${port}`)
  const safe = normalize(url.pathname).replace(/^(\.\.[/\\])+/, '')
  let file = join(root, safe === '/' ? 'index.html' : safe)
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html')
  if (!existsSync(file) || statSync(file).isDirectory()) {
    file = join(root, '404.html')
    res.statusCode = 200
  }
  res.setHeader('Content-Type', types[extname(file)] || 'application/octet-stream')
  createReadStream(file).pipe(res)
}).listen(port, '127.0.0.1', () => {
  console.log(`Pages preview http://127.0.0.1:${port}`)
})
