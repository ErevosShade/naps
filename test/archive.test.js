import test from 'node:test'
import assert from 'node:assert/strict'
import { publications } from '../client/data.ts'
import { findPublications, collections } from '../client/archive.ts'

test('editorial destinations are article URLs on approved sources', () => {
  const items = publications.filter(p => p.type === 'Editorial')
  for (const item of items) {
    if (!item.url) {
      assert.ok([11, 13, 14, 15, 16, 101, 102, 103].includes(item.id))
      continue
    }
    const url = new URL(item.url)
    assert.ok(['drive.google.com', 'docs.google.com', 'naps2024.vercel.app',
      'naps-website.vercel.app', 'napsbit.wordpress.com'].includes(url.hostname))
    assert.notEqual(url.pathname, '/')
  }
  const features = items.filter(item => item.topic)
  assert.deepEqual(features.map(item => item.id), [6, 19, 21])
  for (const item of features) assert.equal(new URL(item.url).hostname, 'drive.google.com')
})

test('entries have distinct IDs and secure source links', () => {
  assert.equal(new Set(publications.map(p => p.id)).size, publications.length)
  for (const item of publications) {
    assert.ok(item.title && item.tag)
    if (item.type !== 'Editorial' || item.url) assert.equal(new URL(item.url).protocol, 'https:')
  }
})

test('search, section and season filters compose', () => {
  const saved = new Set([11, 3])
  assert.equal(findPublications('saved', 'Editorial', '', saved)[0].id, 11)
  assert.equal(findPublications('search', 'All', 'AURORA 5 jan', saved)[0].id, 3)
  assert.equal(findPublications('editorials', 'Hindi', 'स्वमूल्यांकन', saved)[0].id, 4)
  assert.equal(findPublications('editions', 'Summer', 'Aurora', saved).length, 0)
  assert.equal(findPublications('editions', 'All', '', saved, '2025–26').length, 3)
  assert.ok(collections.includes('2025'))
})
