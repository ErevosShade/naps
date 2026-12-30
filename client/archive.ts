import { publications } from './data.ts'

export const titles = {
  home: 'Home', editorials: 'Editorials', editions: 'Editions',
  teams: 'Teams', epistle: 'Epistle', about: 'About Us', search: 'Search', saved: 'Saved'
}
export type Page = keyof typeof titles
export const collections = [...new Set(publications.filter(p => p.type !== 'Editorial').map(p => p.tag))]
export function findPublications(page: Page, filter: string, query: string, saved: Set<number>, year = '') {
  const words = query.toLowerCase().trim().split(/\s+/)
  return publications.filter(item => {
    if (page === 'saved' && !saved.has(item.id)) return false
    if (page === 'editorials' && item.type !== 'Editorial') return false
    if (page === 'editions' && item.type === 'Editorial') return false
    if (year && item.tag !== year) return false
    if (!['All', item.tag, item.type].includes(filter)) return false
    const terms = [item.title, item.tag, item.type, item.date, item.topic].join(' ').toLowerCase()
    return words.every(word => /^\d+$/.test(word)
      ? terms.split(/\D+/).includes(word)
      : terms.includes(word))
  })
}
