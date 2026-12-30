import test from 'node:test'
import assert from 'node:assert/strict'
import { matchFile } from '../scripts/linktree-match.js'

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
