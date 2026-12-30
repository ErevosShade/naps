import { mkdir, readFile, writeFile } from 'node:fs/promises'
import filenames from '../document-files.json' with { type: 'json' }

export function downloadAddress(source) {
  const url = new URL(source)
  if (url.protocol !== 'https:') throw new Error('Expected HTTPS')
  if (url.hostname === 'docs.google.com') {
    const id = url.pathname.match(/^\/document\/d\/([\w-]+)/)?.[1]
    if (id) return 'https://docs.google.com/document/d/' + id + '/export?format=pdf'
  }
  if (url.hostname === 'drive.google.com') {
    const id = url.pathname.match(/^\/file\/d\/([\w-]+)/)?.[1] || url.searchParams.get('id')
    if (id && /^[\w-]+$/.test(id)) {
      const target = new URL('https://drive.google.com/uc?export=download')
      target.searchParams.set('id', id)
      const resource = url.searchParams.get('resourcekey')
      if (resource) target.searchParams.set('resourcekey', resource)
      return target.href
    }
  }
  throw new Error('No Google document or Drive file URL')
}

export function isPDF(bytes) {
  return bytes.subarray(0, 5).toString() === '%PDF-' && bytes.subarray(-1024).includes('%%EOF')
}

export async function downloadDocuments(links) {
  const directory = new URL('../docs/', import.meta.url)
  await mkdir(directory, { recursive: true })
  const failures = []
  await Promise.all(Object.entries(filenames).map(async ([id, name]) => {
    const path = new URL(name, directory)
    try {
      const existing = await readFile(path).catch(error => {
        if (error.code !== 'ENOENT') throw error
      })
      if (existing) {
        if (!isPDF(existing)) throw new Error('Existing file is not a PDF')
        return
      }
      if (!links[id]) throw new Error('No verified source URL')
      const response = await fetch(downloadAddress(links[id]), {signal: AbortSignal.timeout(15000)})
      if (!response.ok) throw new Error('HTTP ' + response.status)
      const bytes = Buffer.from(await response.arrayBuffer())
      if (!isPDF(bytes)) throw new Error('Source did not return a PDF')
      await writeFile(path, bytes, { flag: 'wx' })
      console.log('Saved docs/' + name)
    } catch (error) {
      failures.push(name + ': ' + error.message)
    }
  }))
  if (failures.length) throw new Error(failures.join('; '))
}
