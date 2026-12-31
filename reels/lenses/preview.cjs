// Local review only. Run from the preview worktree after npm run build.
const send = require('next/dist/compiled/send')
const { extname } = require('node:path')
const port = 4137

require('node:http').createServer((req, res) => {
  let path = req.url.split('?')[0]
  if (path.endsWith('/')) path += 'index.html'
  if (!extname(path)) path += '.html'
  // Map top-level page segment prefetches to the nested files in this export.
  path = path.replace(/^(\/(about|experiments)\/__next\.\2)\.__PAGE__\.txt$/, '$1/__PAGE__.txt')
  send(req, path, { root: 'out', maxAge: 0 }).on('error', () => {
    res.statusCode = 404
    res.end()
  }).pipe(res)
}).listen(port, '127.0.0.1', () => {
  console.log('http://127.0.0.1:4137/work/claude-lenses')
})
