import { chromium } from 'playwright-core'
import { mkdir, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const savedPage = process.env.NAPS_TEAM_FILE
const source = savedPage ? pathToFileURL(resolve(savedPage)).href : 'https://naps2024.vercel.app/teams'
const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || (process.platform === 'win32' ? 'msedge' : 'chrome') })
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 2 })
  if (savedPage) {
    // Saved web pages contain rendered content. Do not execute bundled scripts.
    await page.route('**/*', route => {
      const url = new URL(route.request().url())
      if (url.protocol === 'file:' && ['document','image','stylesheet','font'].includes(route.request().resourceType())) {
        return route.continue()
      }
      return route.abort()
    })
  }
  const response = await page.goto(source, { waitUntil: 'domcontentloaded', timeout: 30000 })
  if (!response.ok() || new URL(page.url()).origin !== new URL(source).origin) {
    throw new Error('Unexpected Teams page response: ' + response.status())
  }
  await page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {})
  const dir = 'client/public/team'
  const photos = []
  const seen = new Set()
  const images = page.locator('img:visible')
  await page.evaluate(() => document.querySelectorAll('img').forEach(img => { img.loading = 'eager' }))
  await page.waitForLoadState('networkidle', { timeout: 5000 }).catch(() => {})
  for (const image of await images.all()) {
    await image.scrollIntoViewIfNeeded({ timeout: 4000 })
    await image.evaluate(img => img.decode()).catch(() => {})
    const info = await image.evaluate(img => {
      const src = img.currentSrc || img.src
      if (!src || img.closest('nav, footer, header') ||
          /logo|icon|placeholder|background/i.test(img.alt + ' ' + src.slice(0, 250)) ||
          img.width < 96 || img.height < 96 || !img.naturalWidth) return null
      let parent = img.parentElement
      let lines = []
      while (parent && Array.from(parent.querySelectorAll('img')).filter(node => node.width >= 96).length === 1) {
        lines = parent.innerText.split('\n').map(x => x.trim()).filter(Boolean)
        if (lines.length && lines.length <= 4 && lines.join(' ').length < 140) break
        lines = []
        parent = parent.parentElement
      }
      const name = lines.shift() || img.alt || 'NAPS team'
      const headings = document.querySelectorAll('main h1, main h2, section h1, section h2')
      const heading = Array.from(headings).reverse().find(node =>
        (node.compareDocumentPosition(img) & Node.DOCUMENT_POSITION_FOLLOWING) &&
        !node.closest('figure,article') && !parent?.contains(node) && node.innerText.length <= 70)
      const group = heading?.innerText.trim() || ''
      return {src, name, details: [...new Set(lines)], group}
    })
    if (!info || seen.has(info.src)) continue
    seen.add(info.src)
    await mkdir(dir, {recursive: true})
    const file = 'photo-' + (photos.length + 1) + '.png'
    await image.screenshot({path: dir + '/' + file, animations: 'disabled', timeout: 6000})
    photos.push({image: './team/' + file, name: info.name, details: info.details, group: info.group})
  }
  if (!photos.length) throw new Error('No public team photos were found. The existing directory was kept.')
  await writeFile('client/teams.json', JSON.stringify(photos, null, 2) + '\n')
  console.log('Imported ' + photos.length + ' photos. Review the captions in client/teams.json before publishing.')
} finally {
  await browser.close()
}
