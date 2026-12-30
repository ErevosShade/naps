import { useState } from 'react'
import { publications } from './data'
import { External, Icon, PublicationTitle, Save, sourceLabel } from './ui'
import { ReadingRoom, Spotlight } from './Books'

function EditorialIndex() {
  const [language, setLanguage] = useState('English')
  const [limit, setLimit] = useState(5)
  const entries = publications.filter(p => p.type === 'Editorial' && p.url && !p.topic && p.tag === language)
  return <section className="index">
    <div className="heading">
      <h2>More editorials</h2><i/>
      <div className="filters">
        {['English','Hindi'].map(lang =>
          <button key={lang} aria-pressed={lang === language} onClick={() => {
            setLanguage(lang)
            setLimit(5)
          }}>{lang === 'Hindi' ? 'हिन्दी' : lang}</button>)}
      </div>
    </div>
    {entries.slice(0,limit).map((item, i) =>
      <div key={item.id} className="row">
        <span>{String(i+1).padStart(2, '0')}</span>
        <div><small>{sourceLabel(item.url)}</small><PublicationTitle item={item}/></div><Save item={item}/>
      </div>)}
    {entries.length > limit && <button className="more" onClick={() => setLimit(limit+5)}>Show more <Icon name="arrow"/></button>}
  </section>
}

const features = publications.filter(item => item.topic).slice(0, 3)

function FrontPage() {
  const [index, setIndex] = useState(0)
  const lead = features[index]
  return <>
    <div className="front-page">
      <section className="lead" aria-label="Featured editorials">
        <div key={index} className={'art panel' + index}/>
        <div className="kicker">Featured editorial</div>
        <Save item={lead}/>
        <div className="lead-text" aria-live="polite">
          <small>{lead.topic} {'\u00b7'} {sourceLabel(lead.url)}</small>
          <h1>{lead.url ? <External url={lead.url}>{lead.title}</External> : lead.title}</h1>
        </div>
        <div className="lead-controls">
          {features.map((item, i) =>
            <button key={item.id} aria-pressed={i === index} aria-label={'Feature ' + item.title}
              onClick={() => setIndex(i)} />)}
        </div>
      </section>
      <div className="book-panel">
        <a className="book-title" href="#editions">Seasonal editions <Icon name="out"/></a>
        <Spotlight/>
      </div>
    </div>
    <div className="heading"><h2>Editor’s picks</h2><i/><a href="#editorials">All editorials <Icon name="arrow"/></a></div>
    <section className="picks">
      {features.map((item, i) => i !== index &&
        <article key={item.id}>
          <div className={'art panel' + i}/>
          <div className="caption">
            <small>{item.topic} {'\u00b7'} {sourceLabel(item.url)}</small>
            <PublicationTitle item={item}/>
          </div>
          <Save item={item}/>
        </article>)}
    </section>
  </>
}

export function Home() {
  return <>
    <FrontPage/>
    <a className="bulletin" href="#epistle">
      <b>The Epistle</b><span>Get verified institute notices for your batch.</span><Icon name="arrow"/>
    </a>
    <EditorialIndex/>
    <ReadingRoom/>
    <section className="society">
      <div>
        <small>About NAPS</small>
        <h2>News and Publication Society</h2>
        <p>We cover campus events, interview alumni and visiting speakers, and share institute announcements with students. Our events include JournoCon, Vox Populi and The Journalist Hour.</p>
        <div className="actions">
          <a href="#about">About the society <Icon name="arrow"/></a>
          <a href="#teams">Meet the team <Icon name="arrow"/></a>
        </div>
      </div>
      <img alt="News and Publication Society, BIT Mesra" src="./naps-logo.svg"/>
    </section>
  </>
}
