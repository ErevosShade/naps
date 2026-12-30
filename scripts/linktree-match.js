const allowed = new Set(['drive.google.com', 'docs.google.com', 'napsbit.wordpress.com',
  'naps-website.vercel.app', 'naps2024.vercel.app'])

function key(text) {
  return text.trim().normalize('NFC').toLowerCase()
    .replace(/\s*(?:[-–] google (?:docs|drive)|\| naps)\s*$/i, '')
    .replace(/\.pdf$/i, '')
    .replace(/[^\p{L}\p{N}\p{M}]/gu, '')
}

// Only shorten titles at a subtitle boundary. Keep years and whole words
// in the main title, so “Budget 2022” cannot match “Budget 2025”.
function titleKeys(text) {
  const main = text.split(/[:：]|\s+[–—-]\s+/, 1)[0]
  const keys = [key(text)]
  if (key(main).length >= 8 && /\s/.test(main.trim())) keys.push(key(main))
  return keys
}

export function matchFile(title, links) {
  const matches = new Set()
  const variants = new Set()
  const [full, short] = titleKeys(title)
  for (const link of links) {
    if (!link.title || !URL.canParse(link.url)) continue
    const url = new URL(link.url)
    if (url.protocol !== 'https:' || !allowed.has(url.hostname) || url.pathname === '/') continue
    if (url.hostname.endsWith('.google.com') && !/^\/(file\/d\/|document\/d\/|open\?id=)/.test(url.pathname + url.search)) continue
    const [listed, prefix] = titleKeys(link.title)
    if (listed === full) matches.add(link.url)
    else if (listed === short || prefix === full) variants.add(link.url)
  }
  const candidates = matches.size ? matches : variants
  return candidates.size === 1 ? [...candidates][0] : null
}
