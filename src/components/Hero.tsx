import {motion,useScroll,useTransform,useReducedMotion} from 'framer-motion';
import {content as c} from '../content';
export default function Hero({ revealed }: { revealed: boolean }){
const {scrollY}=useScroll();const r=useReducedMotion();
const img=useTransform(scrollY,[0,700],[0,r?0:32]);
return(<motion.header className="hero" initial={revealed?false:{opacity:0}} animate={{opacity:revealed?1:0}} transition={{duration:0}}>
<motion.img src="/hero.webp" alt="A royal lakeside wedding mandap with pink drapes and floral garlands at golden hour" width={1344} height={756} style={{y:img}} className="hero-image"/>
<div aria-hidden className="hero-shade"/>
{!r&&<div aria-hidden className="absolute inset-0 z-[1] overflow-hidden pointer-events-none">
{Array.from({length:7},(_,i)=><motion.span key={i} className="hero-petal" style={{left:`${9+i*13}%`,width:12+(i%3)*3,height:19+(i%3)*4}} initial={{y:'-5vh',x:0,rotate:0,opacity:0}} animate={{y:'105vh',x:[0,14,-10,8,0],rotate:[0,90,210,310,360],opacity:[0,.35,.35,.25,0]}} transition={{duration:12+(i%4)*2,delay:i*1.4,repeat:Infinity,ease:'linear'}}/>)}
</div>}
<div className="hero-content">
<p lang="sa" className="hero-scripture">{c.ganesh}</p>
<div aria-hidden className="hero-monogram">A<span>&amp;</span>T</div>
<p className="hero-kicker">Save the Date</p>
<h1 className="hero-title">{c.bride} &amp; {c.groom}</h1>
<div className="hairline"/>
<div className="hero-invite">
<p className="hero-invite-kicker">together with their families</p>
<p className="hero-invite-copy">{c.welcome}</p>
</div>
<p className="hero-meta">{c.dateText} | {c.venue}</p>
<p className="hero-note">{c.formal}</p>
<p className="hero-note">{c.hashtag}</p>
</div></motion.header>)}
