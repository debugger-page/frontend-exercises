// Demo server for Frontend Ep 1. Nothing to install: node server.mjs
// Every delay is deliberate and listed at the bottom of this file.
import http from 'node:http'
import zlib from 'node:zlib'
const wait = ms => new Promise(r => setTimeout(r, ms))
// solid 600x300 PNG, made in code
function png(w, h) {
  const crcT = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0 })
  const crc = b => { let c = 0xffffffff; for (const x of b) c = crcT[(c ^ x) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0 }
  const chunk = (t, d) => { const l = Buffer.alloc(4), c = Buffer.alloc(4), td = Buffer.concat([Buffer.from(t), d]); l.writeUInt32BE(d.length); c.writeUInt32BE(crc(td)); return Buffer.concat([l, td, c]) }
  const ih = Buffer.alloc(13); ih.writeUInt32BE(w, 0); ih.writeUInt32BE(h, 4); ih[8] = 8; ih[9] = 2
  const row = Buffer.concat([Buffer.from([0]), Buffer.alloc(w * 3, 0x99)])
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ih), chunk('IDAT', zlib.deflateSync(Buffer.concat(Array(h).fill(row)))), chunk('IEND', Buffer.alloc(0))])
}
const page = (head, body) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>demo</title>${head}</head><body>${body}</body></html>`
const text = '<h1>Orders</h1><p id="p">First paragraph</p>'
const demos = [
  ['script-blocking', 'A 2 s script in the head'], ['script-defer', 'The same script with defer'], ['css-blocking', 'A 2 s stylesheet'],
  ['img-no-size', 'An image without width and height'], ['img-with-size', 'The same image with both'], ['busy', 'A button on a busy page: click it right after it opens'],
]
const pages = {
  '/': page('', '<h1>How the browser works: demos</h1><ol>' + demos.map(([u, t]) => `<li><a href="/${u}">${t}</a></li>`).join('') + '</ol>'),
  '/script-blocking': page('<script src="/slow.js"></script>', text),
  '/script-defer': page('<script defer src="/slow.js"></script>', text),
  '/css-blocking': page('<link rel="stylesheet" href="/slow.css">', text),
  '/img-no-size': page('', '<h1>Orders</h1><img src="/slow.png" alt=""><p id="p">First paragraph</p>'),
  '/img-with-size': page('', '<h1>Orders</h1><img src="/slow.png" alt="" width="600" height="300"><p id="p">First paragraph</p>'),
  '/busy': page('', `<button id="b" onclick="document.body.append('clicked')">Click</button><script>
    addEventListener('load', () => setTimeout(() => { const t = performance.now(); while (performance.now() - t < 2000); }, 300))</script>`),
}
const server = http.createServer(async (q, r) => {
  if (pages[q.url]) { r.setHeader('content-type', 'text/html'); return r.end(pages[q.url]) }
  if (q.url === '/slow.js') { await wait(2000); r.setHeader('content-type', 'text/javascript'); return r.end('window.ran = performance.now()') }
  if (q.url === '/slow.css') { await wait(2000); r.setHeader('content-type', 'text/css'); return r.end('h1{color:#F2394A}') }
  if (q.url === '/slow.png') { await wait(1000); r.setHeader('content-type', 'image/png'); return r.end(png(600, 300)) }
  r.statusCode = 404; r.end()
})
server.listen(4321, '127.0.0.1', () => console.log('Open http://localhost:4321'))
