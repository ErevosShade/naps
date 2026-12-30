import { readFile, writeFile } from 'node:fs/promises'
import { chromium } from 'playwright-core'
import { publications } from '../client/data.ts'
import { matchFile } from '../client/scripts/linktree-match.js'
import { downloadDocuments } from '../client/scripts/documents.js'

const source = 'https://linktr.ee/naps.bitmesra'
const unresolved = publications.filter(p => p.type === 'Editorial' && !p.url)

async function readDirectory() {
  const saved = process.env.NAPS_LINKTREE_HTML
  const browser = await chromium.launch({
    channel: process.env.BROWSER_CHANNEL || (process.platform === 'win32' ? 'msedge' : 'chrome')
  })
  try {
    const page = await browser.newPage({ javaScriptEnabled: !saved })
    if (saved) {
      await page.route('**/*', route => route.abort())
      await page.setContent(await readFile(saved, 'utf8'))
    } else {
      const response = await page.goto(source, { waitUntil: 'domcontentloaded', timeout: 15000 })
      if (!response.ok()) throw new Error('Linktree returned HTTP ' + response.status())
      await page.waitForSelector('a[href*="drive.google.com"]', {timeout: 5000}).catch(() => {})
    }
    return await page.evaluate(() => {
      const links = []
      const data = document.getElementById('__NEXT_DATA__')
      if (data) {
        const embedded = JSON.parse(data.textContent).props?.pageProps?.links
        if (Array.isArray(embedded)) links.push(...embedded.map(({title, url}) => ({title, url})))
      }
      for (const anchor of document.querySelectorAll('a[href]')) {
        const titles = [anchor.innerText, anchor.getAttribute('aria-label'), anchor.querySelector('p')?.textContent]
        for (const title of titles) if (title) links.push({title, url: anchor.href})
      }
      return links
    })
  } finally {
    await browser.close()
  }
}

const file = 'client/editorial-links.json'
const replacements = JSON.parse(await readFile(file, 'utf8'))
if (unresolved.length) {
  const links = await readDirectory().catch(error => {
    console.warn('Could not read Linktree:', error.message)
    return []
  })
  let added = 0
  for (const item of unresolved) {
    const url = matchFile(item.title, links)
    if (!url) continue
    replacements[item.id] = url
    added++
  }
  if (added) await writeFile(file, JSON.stringify(replacements, null, 2) + '\n')
  console.log('Added ' + added + ' editorial matches from Linktree.')
}
try {
  await downloadDocuments(replacements)
} catch (error) {
  console.warn('Documents still missing:', error.message)
  if (process.argv[1]?.endsWith('linktree.js')) process.exitCode = 1
}
