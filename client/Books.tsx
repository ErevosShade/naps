import { useState } from 'react'
import { publications } from './data'
import { collections } from './archive'
import { External, Icon } from './ui'

const volumes = collections.map((year, i) => {
  const issues = publications.filter(p => p.tag === year)
  const {title, type} = issues[0]
  return {
    year, season: type, count: issues.length,
    name: title.split(' · ')[0].replace(' Edition', ''),
    art: i % 4, href: '#editions/' + encodeURIComponent(year)
  }
})

function Cover({index}: {index: number}) {
  const volume = volumes[index]
  return <div className={'volume cover' + volume.art}>
    <div className="landscape"/>
    <div className="imprint">NAPS <i/> BIT MESRA</div>
    <strong className={volume.name.length > 8 ? 'long' : ''}>{volume.name}</strong>
    <span>{volume.season} edition</span>
    <span>{volume.year}</span>
  </div>
}

export function Bookshelf() {
  return <section className="shelf" aria-label="Recent editions">
    {volumes.slice(0,4).map((v, index) =>
      <a key={v.year} href={v.href}>
        <Cover index={index}/>
        <div className="book-info">{v.count} issues <Icon name="arrow"/></div>
      </a>)}
  </section>
}

export function ReadingRoom() {
  const [selected, setSelected] = useState(0)
  const volume = volumes[selected]
  return <section className="reading">
    <div className="heading">
      <h2>Issue archive</h2><i/><a href="#editions">All editions <Icon name="arrow"/></a>
    </div>
    <div className="editions-layout">
      <div className="seasons" aria-label="Choose an edition" role="group">
        {volumes.map((item,i) =>
          <button key={item.year} aria-pressed={i === selected} onClick={() => setSelected(i)}>
            {item.season} {item.year} <Icon name="arrow"/>
          </button>)}
      </div>
      <a className="selected-book" key={selected} href={volume.href}><Cover index={selected}/></a>
      <div className="issues" aria-live="polite">
        <small>{volume.season} {volume.year}</small>
        <h3>{volume.name === volume.season ? volume.season + ' Edition' : volume.name}</h3>
        {publications.filter(p => p.tag === volume.year).map(p =>
          <External key={p.id} url={p.url}>
            {p.title.split(' · ')[1] || p.title}<span>{p.date}</span>
          </External>)}
      </div>
    </div>
  </section>
}

export function Spotlight() {
  const [index, setIndex] = useState(0)
  const next = (index + 1) % volumes.length
  const volume = volumes[index]
  return <section className="spotlight" aria-label="Seasonal editions">
    <div className="pair">
      <button className="rear" key={'rear'+next} onClick={() => setIndex(next)}
        aria-label={'Show ' + volumes[next].season + ' ' + volumes[next].year}>
        <Cover index={next}/>
      </button>
      <a key={index} className="front" href={volume.href}
        aria-label={'Browse ' + volume.season + ' ' + volume.year}>
        <Cover index={index}/>
      </a>
    </div>
    <div className="pager">
      <button aria-label="Previous edition" onClick={() => setIndex((index + volumes.length - 1) % volumes.length)}>
        <Icon name="arrow"/>
      </button>
      <a href={volume.href} aria-live="polite">{volume.season} {volume.year} <i/> {volume.count} issues</a>
      <button aria-label="Next edition" onClick={() => setIndex(next)}><Icon name="arrow"/></button>
    </div>
  </section>
}
