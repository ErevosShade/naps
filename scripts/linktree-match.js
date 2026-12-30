const allowed = new Set(['drive.google.com', 'docs.google.com', 'napsbit.wordpress.com',
  'naps-website.vercel.app', 'naps2024.vercel.app'])

function key(text) {
  return text.trim().normalize('NFC').toLowerCase()
    .replace(/\s*(?:[-–] google (?:docs|drive)|\| naps)\s*$/i, '')
    .replace(/\.pdf$/i, '')
    .replace(/[^\p{L}\p{N}\p{M}]/gu, '')
}

export function matchFile(title, links) {
  const matches = new Set()
  for (const link of links) {
    if (!link.title || key(link.title) !== key(title) || !URL.canParse(link.url)) continue
    const url = new URL(link.url)
    if (url.protocol !== 'https:' || !allowed.has(url.hostname) || url.pathname === '/') continue
    if (url.hostname.endsWith('.google.com') && !/^\/(file\/d\/|document\/d\/|open\?id=)/.test(url.pathname + url.search)) continue
    matches.add(link.url)
  }
  return matches.size === 1 ? [...matches][0] : null
}
