import {useEffect,useState} from 'react';
export default function TopBar(){const [s,setS]=useState(false);useEffect(()=>{const f=()=>setS(scrollY>innerHeight*.8);addEventListener('scroll',f,{passive:true});return()=>removeEventListener('scroll',f)},[]);
return(<nav aria-label="Sections" className={`site-nav ${s?'':'-translate-y-full'}`}>{[['Events','events'],['Venue','venue'],['RSVP','rsvp']].map(([l,id])=><a key={id} href={`#${id}`}>{l}</a>)}</nav>)}
