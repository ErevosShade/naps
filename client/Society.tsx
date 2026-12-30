import { useState } from 'react'
import { External, Icon, linktree } from './ui'
import photos from './teams.json'

const directory = 'https://naps2024.vercel.app/teams'
const team: {image: string, name: string, details: string[], group: string}[] = photos

export function Teams() {
  const [query, setQuery] = useState('')
  const members = team.filter(member =>
    [member.name, member.group, ...member.details].join(' ').toLowerCase().includes(query.trim().toLowerCase()))
  return <section className="inside team">
    <small>News and Publication Society</small>
    <h1>Meet the <em>team.</em></h1>
    {team.length > 0 && <label><Icon name="search"/>
      <input type="search" aria-label="Search team" placeholder="Search by name, team or role"
        value={query} onChange={event => setQuery(event.target.value)}/>
      <span role="status">{members.length} of {team.length}</span>
    </label>}
    {team.length > 0 && !members.length && <p>No matching profiles. Try another name or role.</p>}
    {[...new Set(members.map(member => member.group))].map(group =>
      <section key={group}>
        {group && <div className="heading"><h2>{group}</h2><i/></div>}
        <div className="portraits">
          {members.filter(member => member.group === group).map(member =>
            <figure key={member.image}>
              <img loading="lazy" src={member.image} alt={member.name}/>
              <figcaption>{member.name}</figcaption>
              {member.details.map(text => <p key={text}>{text}</p>)}
            </figure>)}
        </div>
      </section>)}
    <p><External url={directory}>NAPS team directory</External></p>
    <p>For current membership and recruitment updates, visit <External url={linktree}>NAPS on Linktree</External>.</p>
  </section>
}

const questions = [
  ['How do I find my batch group?', 'Check the society’s Linktree for your entry year. If your batch is missing, contact NAPS on Instagram and mention your programme and year of admission.'],
  ['Who verifies the notices?', 'The NAPS team checks information against announcements from BIT Mesra before circulating it to students.'],
  ['Where can I check the original notice?', 'For dates, changes and deadlines, refer to the institute announcement or the office that issued the notice.']
]

export function Epistle() {
  const [expanded, setExpanded] = useState<number | null>(0)
  return <section className="inside epistle">
    <small>BIT Mesra · Student notices</small>
    <h1>The <em>Epistle.</em></h1>
    <div className="epistle-intro">
      <div>
        <h2>Campus notices for your batch</h2>
        <p>NAPS checks official institute announcements and shares them through batch-specific WhatsApp groups. Look for your year of admission when choosing a group.</p>
        <div className="actions">
          <External url={linktree}>Find your batch</External>
          <External url="https://instagram.com/naps_bitmesra">Contact NAPS</External>
        </div>
      </div>
      <aside>
        <small>Past batches</small>
        <h3>Epistle ’23</h3>
        <p>This archived invitation is for the 2023 intake. The link may have expired.</p>
        <External url="https://chat.whatsapp.com/CCNNR0NmJuz3935zUyCdgF">2023 WhatsApp group</External>
      </aside>
    </div>
    <div className="heading"><h2>Common questions</h2><i/></div>
    {questions.map(([q,a], i) => <div className="question" key={q}>
      <button aria-expanded={expanded === i} aria-controls={'answer-' + i}
        onClick={() => setExpanded(expanded === i ? null : i)}>
        {q}<Icon name="arrow"/>
      </button>
      <p id={'answer-' + i} hidden={expanded !== i}>{a}</p>
    </div>)}
    <p className="resources">
      <External url="https://bitmesra.ac.in/">BIT Mesra</External>
      <External url="https://www.cygnusadvertising.in/cldoc/BITM-NL-Oct-2024.pdf#page=15">About Epistle in BIT by BIT</External>
      <External url="https://theepistle.weebly.com/">Epistle archive</External>
    </p>
  </section>
}
