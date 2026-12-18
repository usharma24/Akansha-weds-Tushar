import {content as c} from '../content';
export default function Footer(){return(<footer className="site-footer"><p lang="sa" className="eyebrow">{c.ganesh}</p><p className="font-display text-2xl">{c.formal}</p><p>{c.signoff}</p>
<button className="btn btn-secondary" onClick={()=>window.scrollTo({top:0,behavior:'smooth'})}>Back to top</button></footer>)}
