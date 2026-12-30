import { useContext, useState } from 'react'
import { findPublications } from './archive'
import { Bookmarks, Icon, PublicationTitle, Save, sourceLabel } from './ui'
import type { Publication } from './data'
import './editorials.css'

const sections: Record<string, number[]> = {
  'Arts & culture': [6, 12, 15, 41, 53, 57, 61, 64, 72, 73, 77, 84, 88, 90, 93, 97, 98, 103],
  'Education': [29, 50, 83],
  'Environment': [32, 65],
  'Politics & economy': [13, 16, 34, 35, 36, 42, 59, 60, 66, 78, 91, 94, 99],
  'Society': [11, 23, 43, 44, 52, 63, 69, 70, 87, 89, 95],
  'Sports': [14, 21, 54, 55, 67, 92],
  'Technology': [33, 51, 62, 68],
  'Perspectives': [4, 19, 26, 76, 101, 102]
}
function sectionOf(item: Publication) {
  return Object.keys(sections).find(label => sections[label].includes(item.id)) ?? 'Perspectives'
}

// Reading order in the nine-panel art sheet, then the illustrated seasonal picks.
const artIds = [29, 32, 33, 67, 90, 61, 36, 84, 65, 6, 19, 21]

function CoverStory({item}: {item: Publication}) {
  const slot = artIds.indexOf(item.id)
  const x = ['0%', '50%', '100%'][slot % 3]
  const y = ['0%', '50%', '100%'][Math.floor(slot / 3)]
  return <article className="cover-story">
    <div className="story-frame">
      {slot < 9
        ? <div className="story-art" style={{backgroundPosition: x + ' ' + y}}/>
        : <div className={'art panel' + (slot - 9)}/>}
    </div>
    <Save item={item}/>
    <div className="story-label">{sectionOf(item)}<i/>{item.tag}</div>
    <PublicationTitle item={item}/>
  </article>
}

export function Editorials() {
  const {saved} = useContext(Bookmarks)
  const [language, setLanguage] = useState('All')
  const [section, setSection] = useState('All topics')
  const [query, setQuery] = useState('')
  const [gallery, setGallery] = useState(true)
  const [limit, setLimit] = useState(12)
  const [available, setAvailable] = useState(false)

  const articles = findPublications('editorials', language, query, saved)
    .filter(item => (section === 'All topics' || sectionOf(item) === section) && (!available || item.url))
    .sort((a,b) => Number(!a.url) - Number(!b.url))
  const highlights = gallery ? artIds.flatMap(id => articles.filter(p => p.id === id && p.url)) : []
  const rows = articles.filter(p => !highlights.includes(p))
  const count = articles.length
  const shown = Math.min(limit, count)

  function reset() {
    setQuery('')
    setLanguage('All')
    setSection('All topics')
    setAvailable(false)
    setLimit(12)
  }

  return <section className="journal">
    <div className="journal-top">
      <h1>Editorials<em>.</em></h1>
      <label><Icon name="search"/>
        <input type="search" value={query} aria-label="Search editorials" placeholder="Search editorials"
          onChange={e => { setQuery(e.target.value); setLimit(12) }}/>
      </label>
    </div>
    <div className="journal-controls">
      <div className="language" role="group" aria-label="Language">
        {['All','English','Hindi'].map(value => <button key={value} aria-pressed={value === language}
          onClick={() => { setLanguage(value); setLimit(12) }}>
          {value === 'Hindi' ? <span lang="hi">हिन्दी</span> : value}
        </button>)}
      </div>
      <div className="journal-tools">
        <select value={section} aria-label="Choose a topic"
          onChange={e => { setSection(e.target.value); setLimit(12) }}>
          {['All topics', ...Object.keys(sections)].map(value => <option key={value}>{value}</option>)}
        </select>
        <div className="views" role="group" aria-label="Layout">
          <button title="Gallery view" aria-label="Gallery view" aria-pressed={gallery} onClick={() => setGallery(true)}><Icon name="grid"/></button>
          <button title="List view" aria-label="List view" aria-pressed={!gallery} onClick={() => setGallery(false)}><Icon name="list"/></button>
        </div>
      </div>
    </div>
    <div className="journal-summary">
      <span role="status">{count} {count === 1 ? 'editorial' : 'editorials'}</span>
      <label><input type="checkbox" checked={available} onChange={e => { setAvailable(e.target.checked); setLimit(12) }}/>Available to read</label>
    </div>
    {highlights.length > 0 && <div className="journal-grid">
      {highlights.slice(0,limit).map(item => <CoverStory item={item} key={item.id}/>)}
    </div>}
    {rows.length > 0 && <div className="journal-list">
      {rows.slice(0, Math.max(0, limit-highlights.length)).map(item => <div key={item.id} className="row">
        <div>
          <small>{sectionOf(item)} &nbsp; / &nbsp; {item.tag} &nbsp; / &nbsp; {sourceLabel(item.url)}</small>
          <PublicationTitle item={item}/>
        </div>
        <Save item={item}/>
      </div>)}
    </div>}
    {shown < count && <div className="journal-next">
      <span>{shown} of {count}</span>
      <button onClick={() => setLimit(n => n + 12)}>Show more <Icon name="arrow"/></button>
    </div>}
    {count === 0 && <div className="journal-empty">
      <h2>No matching editorials</h2>
      <button onClick={reset}>Clear search and filters <Icon name="close"/></button>
    </div>}
  </section>
}
