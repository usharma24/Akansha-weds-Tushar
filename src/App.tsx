import {useState} from 'react';
import Splash from './components/Splash';import Hero from './components/Hero';import Timeline from './components/Timeline';import Countdown from './components/Countdown';import Venue from './components/Venue';import RSVP from './components/RSVP';import Footer from './components/Footer';import Family from './components/Family';import TwoOfUs from './components/TwoOfUs';import TopBar from './components/TopBar';
export default function App(){
const [splash,setSplash]=useState(()=>sessionStorage.getItem('seen')!=='1');
return(<div className="site-shell">{splash&&<Splash onDone={()=>{sessionStorage.setItem('seen','1');setSplash(false)}}/>}
<TopBar/><main><Hero/><TwoOfUs/><Timeline/><Countdown/><Venue/><Family/><RSVP/></main><Footer/></div>)}
