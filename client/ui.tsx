import { createContext, useContext, useRef, type ReactNode } from 'react'
import type { Publication } from './data'

const paths = {
  grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  list:'M3 5h2m4 0h12M3 12h2m4 0h12M3 19h2m4 0h12',
  arrow:'M3 12h18m-7-7 7 7-7 7',
  out:'M5 19 19 5M6 5h13v13',
  search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5',
  save:'M5 4q0-2 2-2h10q2 0 2 2v18l-7-5-7 5Z',
  menu:'M2 6h20M2 12h20M2 18h20',
  close:'M5 5l14 14M19 5 5 19',
  book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15'
}
export function Icon({name}: {name: keyof typeof paths}) {
  return <svg aria-hidden="true" viewBox="0 0 24 24"><path d={paths[name]}/></svg>
}

export function Brand() {
  const dialog = useRef<HTMLDialogElement>(null)
  return <div className="brand">
    <button className="crest" onClick={() => dialog.current?.showModal()}
      title="Enlarge NAPS crest" aria-label="Enlarge NAPS crest" aria-haspopup="dialog">
      <img src="./naps-logo.svg" alt=""/>
    </button>
    <a href="#home" aria-label="NAPS home">
      <span>NAPS</span>
      <small>News and<br/>Publication<br/>Society</small>
    </a>
    <dialog ref={dialog} aria-label="News and Publication Society crest"
      onClick={event => { if (event.target === dialog.current) dialog.current.close() }}>
      <button aria-label="Close crest" onClick={() => dialog.current?.close()}><Icon name="close"/></button>
      <img src="./naps-logo.svg" alt="BIT Mesra, Ranchi. News and Publication Society"/>
    </dialog>
  </div>
}

export const linktree = 'https://linktr.ee/naps.bitmesra'
export function External({url, children}: {url: string, children: ReactNode}) {
  return <a href={url} target="_blank" rel="noopener noreferrer">{children}<Icon name="out"/></a>
}

export const Bookmarks = createContext({ saved: new Set<number>(), toggle: (_id: number) => {} })

export function Save({item}: {item: Publication}) {
  const {saved, toggle} = useContext(Bookmarks)
  const active = saved.has(item.id)
  return <button data-id={item.id} aria-pressed={active} onClick={() => toggle(item.id)}
    aria-label={(active ? 'Unsave ' : 'Save ') + item.title}><Icon name="save"/></button>
}

export function PublicationTitle({item}: {item: Publication}) {
  return <h3 lang={item.tag === 'Hindi' ? 'hi' : 'en'}>
    {item.url ? <External url={item.url}>{item.title}</External> : item.title}
  </h3>
}

export function sourceLabel(url: string) {
  if (!url) return 'Link unavailable'
  if (/\.pdf($|\?)/i.test(url) || url.startsWith('/')) return 'PDF'
  const host = new URL(url).hostname
  if (host === 'drive.google.com') return 'Google Drive'
  if (host === 'docs.google.com') return 'Google Docs'
  if (host === 'napsbit.wordpress.com') return 'WordPress'
  return 'Article'
}

