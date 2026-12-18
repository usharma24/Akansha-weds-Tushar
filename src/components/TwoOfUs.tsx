import {Reveal} from './Reveal';import {content as c} from '../content';
export default function TwoOfUs(){return(<section className="page-section couple-section"><Reveal className="section-inner">
<p className="eyebrow">The Two of Us</p><h2 className="section-title">{c.bride} &amp; {c.groom}</h2>
<div aria-hidden className="monogram">A<span>&amp;</span>T</div>
<p className="section-intro">{c.intro}</p><p className="eyebrow mt-8">Together Forever</p>
</Reveal></section>)}
