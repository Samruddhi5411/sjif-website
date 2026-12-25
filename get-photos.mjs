// Run once: npm run photos  (saves every photo from sjif.in into src/img/gallery)
import { mkdir, writeFile } from 'node:fs/promises'
await mkdir('src/img/gallery', { recursive: true })
const urls = new Set()
for (const page of ['photos.html', 'about-us.html']) {
  const html = await (await fetch('https://www.sjif.in/' + page)).text()
  for (const [u] of html.matchAll(/https:\/\/\d\.imimg\.com\/[^"' )]+?\.(?:jpe?g|png)/g)) if (!/logo/.test(u)) urls.add(u)
}
let n = 0
for (const u of urls) {
  let r = await fetch(u.replace(/-\d+x\d+(?=\.\w+$)/, '-1000x1000'))
  if (!r.ok) r = await fetch(u)
  if (r.ok) await writeFile(`src/img/gallery/${String(++n).padStart(3, '0')}.${u.split('.').pop()}`, Buffer.from(await r.arrayBuffer()))
}
console.log(n + ' photos saved')
