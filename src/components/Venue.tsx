import {useState} from 'react';import {Reveal} from './Reveal';import {content as c} from '../content';import {events} from '../events';
export default function Venue(){const [id,setId]=useState('palace');const v=c.venues.find(x=>x.id===id)!;const ev=events.filter(e=>e.venueId===id);
return(<section id="venue" className="page-section"><Reveal className="venue-card">
<p className="eyebrow">Finding Us</p><h2 className="section-title">Venues</h2>
<div role="tablist" aria-label="Venues" className="venue-tabs">{c.venues.map(x=><button key={x.id} id={`tab-${x.id}`} role="tab" aria-controls="venue-panel" aria-selected={x.id===id} onClick={()=>setId(x.id)} className="venue-tab">{x.name}</button>)}</div>
<div id="venue-panel" role="tabpanel" aria-labelledby={`tab-${id}`}><h3 className="venue-name">{v.name}, {v.city}</h3>
<ul className="venue-events">{ev.map(e=><li key={e.id}>{e.name} · {e.date} · {e.time}</li>)}</ul>
<a className="btn" href={v.mapsUrl} target="_blank" rel="noreferrer">Get Directions</a></div></Reveal></section>)}
