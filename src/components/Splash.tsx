import { useMemo, useState } from 'react';
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';
import { content as c } from '../content';
import Scene from './Scene';

const petals = Array.from({ length: 18 }, (_, i) => ({
  x: (i % 2 ? 1 : -1) * (40 + ((i * 37) % 150)), y: -60 - ((i * 53) % 160), fall: 220 + ((i * 29) % 200),
  rot: (i % 2 ? 1 : -1) * (120 + ((i * 41) % 200)), d: 1.5 + (i % 4) * 0.2, fill: i % 3 ? 'var(--blush-pink)' : 'var(--rose)',
}));

function Seal() {
  const d = useMemo(() => Array.from({ length: 48 }, (_, i) => {
    const t = (i / 48) * Math.PI * 2, r = 50 + 3 * Math.sin(5 * t) + 2 * Math.sin(3 * t + 1);
    return `${i ? 'L' : 'M'}${(60 + r * Math.cos(t)).toFixed(1)} ${(60 + r * Math.sin(t)).toFixed(1)}`;
  }).join('') + 'Z', []);
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" className="splash-seal-svg">
      <defs><radialGradient id="wax" cx=".35" cy=".3" r=".9"><stop offset="0" stopColor="var(--coral)" /><stop offset=".7" stopColor="var(--rose)" /><stop offset="1" stopColor="var(--rose)" stopOpacity=".85" /></radialGradient></defs>
      <path d={d} fill="url(#wax)" />
      <circle cx="60" cy="60" r="38" fill="none" stroke="rgb(0 0 0 / 22%)" strokeWidth="1.5" transform="translate(.8 .8)" />
      <circle cx="60" cy="60" r="38" fill="none" stroke="rgb(255 255 255 / 40%)" strokeWidth="1.5" />
      <text x="60" y="66" textAnchor="middle" className="splash-seal-mono" fill="rgb(0 0 0 / 25%)" transform="translate(1 1)">A&amp;T</text>
      <text x="60" y="66" textAnchor="middle" className="splash-seal-mono" fill="rgb(255 255 255 / 55%)">A&amp;T</text>
    </svg>
  );
}

export default function Splash({ onDone, onRevealStart }: { onDone: () => void; onRevealStart: () => void }) {
  const reduced = useReducedMotion();
  const [stage, setStage] = useState<'closed' | 'opening' | 'fading'>('closed');
  const openProg = useMotionValue(0);
  const leftRot = useTransform(openProg, o => -108 * o);
  const rightRot = useTransform(leftRot, v => -v);

  const begin = () => {
    if (stage !== 'closed') return;
    onRevealStart();
    if (reduced) return setStage('fading');
    setStage('opening');
    animate(openProg, 1, { duration: 1.8, delay: 0.28, ease: [0.65, 0, 0.2, 1], onComplete: () => setStage('fading') });
  };
  const closed = stage === 'closed';

  return (
    <motion.div className="splash-overlay" initial={{ opacity: 0 }} animate={{ opacity: stage === 'fading' ? 0 : 1 }}
      transition={{ duration: stage === 'fading' ? 1.25 : 0.8, ease: [0.4, 0, 0.2, 1] }} onAnimationComplete={() => stage === 'fading' && onDone()}>
      <motion.div className="splash-backdrop" aria-hidden="true" animate={{ opacity: closed ? 1 : 0 }}
        transition={{ duration: closed ? 0 : 1.8, delay: closed ? 0 : 0.28, ease: [0.4, 0, 0.2, 1] }} />
      <motion.div className="splash-door splash-door-left" style={{ rotateY: leftRot }} aria-hidden="true"><Scene /></motion.div>
      <motion.div className="splash-door splash-door-right" style={{ rotateY: rightRot }} aria-hidden="true"><Scene /></motion.div>

      <motion.div className="splash-door-copy" initial={{ opacity: 0, y: 16 }} animate={{ opacity: closed ? 1 : 0, y: closed ? 0 : -12 }}
        transition={{ duration: closed ? 0.7 : 0.3, delay: closed ? 0.35 : 0, ease: 'easeOut' }}>
        <p className="splash-ganesh" lang="sa">{c.ganesh}</p>
        <h2 className="splash-title">{c.bride} <span>&amp;</span> {c.groom}</h2>
        <p className="splash-date">{c.dateText} · {c.venue}</p>
      </motion.div>

      <motion.p className="splash-prompt" initial={{ opacity: 0 }} animate={{ opacity: closed ? [0.6, 1, 0.6] : 0 }}
        transition={closed ? { duration: 2.2, repeat: Infinity, delay: 0.9 } : { duration: 0.2 }}>Tap the seal to open</motion.p>
      <motion.p className="splash-tag" initial={{ opacity: 0 }} animate={{ opacity: closed ? 1 : 0 }} transition={{ duration: 0.5, delay: 0.7 }}>{c.hashtag}</motion.p>

      {stage === 'opening' && !reduced && (
        <div className="splash-petals" aria-hidden="true">
          {petals.map((p, i) => (
            <motion.svg key={i} width="14" height="18" viewBox="0 0 14 18" initial={{ x: 0, y: 0, opacity: 0, rotate: 0, scale: 0.6 }}
              animate={{ x: p.x, y: [0, p.y, p.fall], opacity: [0, 1, 1, 0], rotate: p.rot, scale: 1 }} transition={{ duration: p.d + 0.6, delay: 0.1, ease: 'easeOut' }}>
              <path d="M7 0c7 6 7 14 0 18C0 14 0 6 7 0Z" fill={p.fill} /></motion.svg>
          ))}
        </div>
      )}

      <div className="splash-seal-wrap">
        <motion.button type="button" className="splash-seal" aria-label="Tap the wax seal to open the invitation" onClick={begin}
          initial={{ scale: 0.7, opacity: 0 }}
          animate={closed ? { scale: reduced ? 1 : [1, 1.05, 1], opacity: 1 } : { scale: 1.25, opacity: 0 }}
          transition={closed ? { scale: { duration: 2.4, repeat: Infinity, delay: 0.9 }, opacity: { duration: 0.6, delay: 0.5 } } : { duration: 0.5, ease: 'easeIn' }}
          whileTap={{ scale: 0.94 }}><Seal /></motion.button>
      </div>
    </motion.div>
  );
}
