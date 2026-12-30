import test from 'node:test'
import assert from 'node:assert/strict'
import { matchFile } from '../client/scripts/linktree-match.js'
import { downloadAddress, isPDF } from '../client/scripts/documents.js'

test('recognizes full titles and unambiguous subtitle variants', () => {
  const title = 'INDIA 2050 : THE BIHAR CHAPTER'
  const url = 'https://drive.google.com/file/d/test/view'
  const variants = [{title: title + '.pdf', url}]
  assert.equal(matchFile('India 2050', variants), url)
  assert.equal(matchFile('India 2050: The Bihar Chapter', variants), url)
  assert.equal(matchFile('India 2050: The Bihar Chapter', [{title:'India 2050', url}]), url)
  assert.equal(matchFile('India 2050: The Delhi Chapter', variants), null)
  assert.equal(matchFile('India 2050', [...variants, {title:'India 2050: A second chapter',url:url+'2'}]), null)
})

test('Drive and Docs downloads reject unsupported sources and sign-in pages', () => {
  assert.equal(downloadAddress('https://docs.google.com/document/d/abc/edit'), 'https://docs.google.com/document/d/abc/export?format=pdf')
  assert.equal(downloadAddress('https://drive.google.com/file/d/abc/view'), 'https://drive.google.com/uc?export=download&id=abc')
  assert.throws(() => downloadAddress('https://example.org/document/d/abc/edit'))
  assert.equal(isPDF(Buffer.from('<html>Sign in</html>')), false)
})

test('Linktree PDF and Docs titles match exactly despite suffixes and repeated markup', () => {
  const pdf = {title: 'RESIGNATION.pdf - Google Drive', url: 'https://drive.google.com/file/d/test/view'}
  assert.equal(matchFile('Resignation', [pdf, pdf]), pdf.url)
  const hindi = {title: 'महाशिवरात्रि: भीतर की शांति खोजने की रात - Google Docs', url: 'https://docs.google.com/document/d/test/edit'}
  assert.equal(matchFile('महाशिवरात्रि: भीतर की शांति खोजने की रात', [hindi]), hindi.url)
  assert.equal(matchFile('Sunday', [{title: 'Sunday.pdf', url: pdf.url}]), pdf.url)
})

test('no substitution of similar titles, unsupported sources or conflicting files', () => {
  const url = 'https://drive.google.com/file/d/test/view'
  assert.equal(matchFile('बजट 2025', [{title:'बजट 2022', url}]), null)
  assert.equal(matchFile('Sunday', [{title:'Sunday',url:'https://example.org/file'}]), null)
  assert.equal(matchFile('Sunday', [{title:'Sunday',url}, {title:'Sunday',url:url + '2'}]), null)
})
