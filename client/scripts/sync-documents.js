import { existsSync } from 'node:fs'
import { readFile, writeFile } from 'node:fs/promises'
import { publications } from '../data.ts'
import filenames from '../document-files.json' with { type: 'json' }
import { matchFile } from './linktree-match.js'
import { downloadDocuments } from './documents.js'

const location = new URL('../editorial-links.json', import.meta.url)
const unresolved = publications.filter(item =>
  filenames[item.id] && !existsSync(new URL('../docs/' + filenames[item.id], import.meta.url)))

async function sync() {
  const links = JSON.parse(await readFile(location, 'utf8'))
  const missing = unresolved.filter(item => !links[item.id])
  if (missing.length) {
    try {
      const source = process.env.NAPS_LINKTREE_HTML
      let html
      if (source) html = await readFile(source, 'utf8')
      else {
        const response = await fetch('https://linktr.ee/naps.bitmesra', { signal: AbortSignal.timeout(8000) })
        if (!response.ok) throw new Error('HTTP ' + response.status)
        html = await response.text()
      }
      const directory = parseDirectory(html)
      for (const item of missing) {
        const url = matchFile(item.title, directory)
        if (url) links[item.id] = url
      }
      if (missing.some(item => links[item.id])) {
        await writeFile(location, JSON.stringify(links, null, 2) + '\n')
      }
    } catch (error) {
      console.warn('Could not refresh public file links:', error.message)
    }
  }
  await downloadDocuments(links)
}

// Linktree can carry its link list in page data, rendered anchors, or both.
function parseDirectory(html) {
  const data = html.match(/<script\b[^>]*id=["']__NEXT_DATA__["'][^>]*>([\s\S]*?)<\/script>/i)
  const embedded = data && JSON.parse(data[1]).props?.pageProps?.links
  const links = Array.isArray(embedded) ? [...embedded] : []
  for (const [,url,body] of html.matchAll(/<a\b[^>]*?\bhref=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)) {
    const title = body.replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').trim()
    links.push({ title, url: url.replace(/&amp;/g, '&') })
  }
  return links.filter(link => typeof link?.title === 'string' &&
    /^https:\/\/(drive|docs)\.google\.com\//.test(link.url))
}

if (process.env.NAPS_SKIP_IMPORT !== '1' && unresolved.length) {
  try { await sync() }
  catch (error) {
    console.warn('Editorial import incomplete:', error.message)
    if (process.env.npm_lifecycle_event === 'links') process.exitCode = 1
  }
}
