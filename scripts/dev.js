import { readFile } from 'node:fs/promises'
import { createServer } from 'vite'

const server = await createServer({ root: 'client' })
await server.listen()
server.printUrls()
if (process.env.NAPS_SKIP_IMPORT !== '1') {
  import('./linktree.js').catch(error => console.warn('Linktree refresh unavailable:', error.message))
}

// Only populate an empty directory. Leave reviewed profiles alone.
const members = JSON.parse(await readFile('client/teams.json', 'utf8'))
if (!members.length && process.env.NAPS_SKIP_IMPORT !== '1') {
  console.info('Loading public team profiles from naps2024.vercel.app in a headless browser…')
  import('./import-teams.js').catch(error => console.warn('Teams import unavailable:', error.message))
}
