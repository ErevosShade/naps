import { useContext, useState } from 'react'
import { collections, findPublications, titles, type Page } from './archive'
import { Bookmarks, External, Icon, linktree, PublicationTitle, Save, sourceLabel } from './ui'
import { Bookshelf } from './Books'

export function ArchivePage({page, year}: {page: Page, year: string}) {
  const { saved } = useContext(Bookmarks)
  const [filter, setFilter] = useState('All')
  const [query, setQuery] = useState('')
  const options = page === 'editorials' ? ['English','Hindi']
    : page === 'editions' ? ['Summer','Winter'] : ['Editorial','Summer','Winter']
  const list = findPublications(page, filter, query, saved, year)
  return <section className="inside">
    <small>NAPS archive</small>
    <h1>{titles[page]}</h1>
    {page === 'editions' && !year && !query && filter === 'All' && <Bookshelf/>}
    {page === 'saved' && <p>Bookmarks are stored in this browser.</p>}
    <label><Icon name="search"/>
      <input id="query" type="search" aria-label="Search archive" value={query}
        autoFocus={page === 'search'} onChange={event => setQuery(event.target.value)}
        placeholder="Search by title, season or language"/>
    </label>
    <div className="filters">
      {['All', ...options].map(option =>
        <button key={option} aria-pressed={option === filter} onClick={() => {
          setFilter(option)
          if (year) location.hash = 'editions'
        }}>{option}</button>)}
      {page === 'editions' && <select aria-label="Publication year" value={year}
        onChange={event => {
          setFilter('All')
          location.hash = event.target.value ? 'editions/' + encodeURIComponent(event.target.value) : 'editions'
        }}>
        <option value="">All years</option>
        {collections.map(tag => <option key={tag}>{tag}</option>)}
      </select>}
      <span role="status">{list.length} {list.length === 1 ? 'result' : 'results'}</span>
    </div>
    {list.map(item => <div className="row" key={item.id}>
      <div>
        <small>{item.type === 'Editorial' ? item.tag + ' / ' + sourceLabel(item.url)
          : item.type + ' / ' + item.tag + (item.date ? ' · ' + item.date : '')}</small>
        <PublicationTitle item={item}/>
      </div>
      <Save item={item}/>
    </div>)}
    {!list.length && <p>{page === 'saved' && !saved.size
      ? <>Use the bookmark icon to save a publication. <a href="#editorials">Explore editorials</a></>
      : 'No matches. Try another search or filter.'}</p>}
    {page !== 'editorials' && <p><External url={linktree}>NAPS on Linktree</External></p>}
  </section>
}
