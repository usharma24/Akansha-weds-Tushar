import {motion,useReducedMotion} from 'framer-motion';import {ReactNode} from 'react';
export const Reveal=({children,delay=0,className=''}:{children:ReactNode;delay?:number;className?:string})=>{
const r=useReducedMotion();
return <motion.div className={className} initial={r?{opacity:0}:{opacity:0,y:24,filter:'blur(6px)'}} whileInView={{opacity:1,y:0,filter:'blur(0px)'}} viewport={{once:true,margin:'-60px'}} transition={{duration:.6,delay,ease:'easeOut'}}>{children}</motion.div>};
