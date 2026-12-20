// Run after npm run build with node --test tests/portfolio.test.mjs
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
const read = (path) =>
  readFileSync(new URL('../.next/server/app/' + path, import.meta.url))
const home = read('index.html').toString()
const urls = Array.from(home.matchAll(/href="(\/work\/[a-z-]+)"/g), (m) => m[1])
const sitemap = read('sitemap.xml.body').toString()
const pages = [
  home,
  ...urls.map((path) => read(path.slice(1) + '.html').toString()),
]
test('all five project cards lead to a full cycle of detail pages', () => {
  assert.equal(new Set(urls).size, 5)
  pages.slice(1).forEach((page, i) => {
    assert.ok(page.includes('href="/#work"'))
    assert.ok(page.includes('href="' + urls[(i + 1) % urls.length] + '"'))
  })
})
test('each page has its own title, canonical, sitemap entry and share image', () => {
  const titles = new Set()
  const paths = ['/', ...urls]
  pages.forEach((html, i) => {
    const path = paths[i]
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)[1]
    assert.equal(new URL(canonical).pathname, path)
    assert.ok(sitemap.includes('<loc>' + new URL(canonical).href + '</loc>'))
    const image = new URL(
      html.match(/<meta property="og:image" content="([^"]+)"/)[1],
    )
    assert.equal(image.pathname, path.replace(/\/$/, '') + '/opengraph-image')
    const png = read(image.pathname.slice(1) + '.body')
    assert.equal(png.readUInt32BE(16), 1200)
    assert.equal(png.readUInt32BE(20), 630)
    titles.add(html.match(/<title>([^<]+)<\/title>/)[1])
  })
  assert.equal(titles.size, pages.length)
})
test('robots rules match the indexing policy of all pages', () => {
  const blocked = read('robots.txt.body').toString().includes('Disallow: /')
  for (const html of pages)
    assert.ok(
      html.includes(
        'name="robots" content="' +
          (blocked ? 'noindex, nofollow' : 'index, follow') +
          '"',
      ),
    )
})
