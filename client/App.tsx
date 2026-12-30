import { useEffect, useRef, useState } from 'react'
import { titles, collections, type Page } from './archive'
import { Home } from './Home'
import { About } from './About'
import { Epistle, Teams } from './Society'
import { ArchivePage } from './ArchivePage'
import { Editorials } from './Editorials'
import { Bookmarks, Brand, External, Icon, linktree } from './ui'

function route() {
  const [key, tag] = location.hash.slice(1).split('/')
  const page = Object.hasOwn(titles, key) ? key as Page : 'home'
  const year = page === 'editions' ? collections.find(v => encodeURIComponent(v) === tag) : ''
  return {page, year: year || ''}
}

function readSaved(): Set<number> {
  try { return new Set(JSON.parse(localStorage.getItem('napsSaved') || '[]')) }
  catch { return new Set() }
}

function Dateline() {
  const today = new Intl.DateTimeFormat('en-GB', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata'
  }).format(new Date())
  return <div className="dateline"><strong>BIT Mesra, Ranchi</strong><span>{today}</span></div>
}

export function App() {
  const [{page, year}, setRoute] = useState(route)
  const [open, setOpen] = useState(false)
  const [saved, setSaved] = useState(readSaved)
  const [message, setMessage] = useState('')
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => {
    const navigate = () => {
      setRoute(route())
      setOpen(false)
    }
    const keyboard = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('hashchange', navigate)
    window.addEventListener('keydown', keyboard)
    return () => {
      window.removeEventListener('hashchange', navigate)
      window.removeEventListener('keydown', keyboard)
      window.clearTimeout(timer.current)
    }
  }, [])

  useEffect(() => {
    document.title = titles[page] + ' | NAPS · BIT Mesra'
    window.scrollTo(0, 0)
  }, [page])

  function toggle(id: number) {
    const next = new Set(saved)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    setSaved(next)
    let text = next.has(id) ? 'Added to Saved' : 'Removed from Saved'
    try { localStorage.setItem('napsSaved', JSON.stringify([...next])) }
    catch { text += ' for this session' }
    setMessage(text)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setMessage(''), 2000)
  }

  return <Bookmarks.Provider value={{saved, toggle}}>
    <header>
      <div className="wrap bar">
        <Dateline/>
        <Brand/>
        <div className="tools">
          <a id="search" href="#search" aria-label="Search publications"
            onClick={() => page === 'search' && document.getElementById('query')?.focus()}>
            <Icon name="search"/>
          </a>
          <a className="saved" href="#saved" aria-label="Saved publications" aria-current={page === 'saved' ? 'page' : undefined}>
            <Icon name="save"/><span>Saved</span>{saved.size > 0 && <b>{saved.size}</b>}
          </a>
          <button id="menu" aria-controls="links" aria-expanded={open} aria-label="Toggle menu"
            onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'menu'}/></button>
        </div>
      </div>
      <nav id="links" className={open ? 'open' : ''} aria-label="Main" onClick={() => setOpen(false)}>
        {(['home','editorials','editions','teams','epistle','about'] as const).map(key =>
          <a key={key} href={'#' + key} aria-current={page === key ? 'page' : undefined}>{titles[key]}</a>)}
      </nav>
    </header>
    <main className="wrap">
      {page === 'home' ? <Home/>
        : page === 'editorials' ? <Editorials/>
        : page === 'about' ? <About/>
        : page === 'teams' ? <Teams/>
        : page === 'epistle' ? <Epistle/>
        : <ArchivePage key={page} page={page} year={year}/>}
    </main>
    <footer>
      <div className="wrap">
        <a href="#home"><img src="./naps-logo.svg" alt=""/>News and Publication Society<br/>BIT Mesra</a>
        <div id="social">
          <External url="https://instagram.com/naps_bitmesra">Instagram</External>
          <External url="https://www.linkedin.com/company/naps-bit/">LinkedIn</External>
          <External url={linktree}>Linktree</External>
        </div>
      </div>
    </footer>
    <div id="notice" role="status">{message}</div>
  </Bookmarks.Provider>
}
