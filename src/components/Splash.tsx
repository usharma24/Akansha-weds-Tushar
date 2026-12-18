import {useState} from 'react';
import {motion,animate,useMotionValue,useTransform,useReducedMotion} from 'framer-motion';
export default function Splash({onDone}:{onDone:()=>void}){
const r=useReducedMotion();const [open,setOpen]=useState(false);
const y=useMotionValue(0);const knot=useTransform(y,[0,150],[1,.4]);
const go=()=>{if(open)return;setOpen(true);animate(y,300,{duration:.6});setTimeout(onDone,r?300:1300)};
return(<motion.div className="splash-overlay" initial={{opacity:0}} animate={{opacity:open&&r?0:1}} transition={{duration:r?.3:.8}}>
<motion.div className="splash-panel" animate={{opacity:open?0:1,y:open?-10:0}} transition={{duration:.4}}>
<p className="eyebrow">You are invited</p>
<div className="splash-mark"><motion.button aria-label="Ribbon: drag down or press Enter to open the invitation" drag="y" dragConstraints={{top:0,bottom:100}} dragElastic={.1} style={{y}} onDragEnd={()=>y.get()>70?go():animate(y,0,{type:'spring',stiffness:300,damping:20})} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}}} className="relative z-10 grid h-11 w-11 touch-none place-items-center rounded-full border-0 bg-transparent p-0 text-[.8rem] font-semibold text-accent cursor-grab"><motion.span style={{scale:knot}}>A&amp;T</motion.span></motion.button></div>
<p className="text-sm text-muted">Drag the ribbon to open</p>
<button className="btn mt-6" onClick={go}>Open Invitation</button></motion.div></motion.div>)}
