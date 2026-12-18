// Palette-only SVG lakeside palace scene. Swap for a real illustration later.
const R = (i: number, m: number) => ((i * 7919 + 13) % m) / m;
const cols = ['var(--ivory)', 'var(--blush-pink)', 'var(--ivory)', 'var(--rose)', 'var(--coral)'];
const Bloom = ({ x, y, r, c }: { x: number; y: number; r: number; c: string }) => (
  <g><circle cx={x} cy={y} r={r} fill={c} stroke="var(--coral)" strokeOpacity=".35" strokeWidth=".6" />
    <circle cx={x} cy={y} r={r * 0.6} fill="var(--ivory)" opacity=".5" /><circle cx={x} cy={y} r={r * 0.2} fill="var(--coral)" /></g>
);
const Leaf = ({ x, y, a }: { x: number; y: number; a: number }) => <ellipse cx={x} cy={y} rx="11" ry="4.5" fill="var(--vine-green)" transform={`rotate(${a} ${x} ${y})`} />;
const topPts = Array.from({ length: 30 }, (_, i) => ({ x: R(i, 997) * 400, y: 3 + R(i * 3, 613) * 30, r: 6 + R(i * 5, 211) * 8 }));
const strands = [24, 62, 100, 142, 200, 258, 300, 338, 376].map((x, i) => ({ x, len: 40 + ((i * 23) % 44) }));
const botPts = Array.from({ length: 13 }, (_, i) => ({ x: R(i, 389) * 120, y: 128 - R(i * 3, 457) * 78, r: 7 + R(i * 5, 197) * 9 }));
const domes = [48, 118, 200, 282, 352];

export default function Scene() {
  return (
    <div className="scene" aria-hidden="true">
      <div className="scene-sky" />
      <svg className="scene-city" viewBox="0 0 400 200" preserveAspectRatio="xMidYMax slice">
        <path d="M0 70 70 40 140 62 210 28 290 58 360 36 400 56V130H0Z" fill="var(--lavender)" opacity=".45" />
        <rect x="10" y="92" width="380" height="44" fill="color-mix(in srgb,var(--blush-pink) 35%,var(--ivory))" />
        {domes.map((x, i) => { const r = i === 2 ? 26 : 17; return (
          <g key={x}><rect x={x - r - 4} y="86" width={2 * r + 8} height="10" fill="var(--ivory)" />
            <path d={`M${x - r} 86a${r} ${r} 0 0 1 ${2 * r} 0Z`} fill="color-mix(in srgb,var(--coral) 25%,var(--ivory))" />
            <path d={`M${x} ${86 - r}v-9`} stroke="var(--coral)" strokeWidth="1.5" /></g>); })}
        {Array.from({ length: 22 }, (_, i) => <path key={i} d={`M${24 + i * 16.5} 126v-14a4 4 0 0 1 8 0v14z`} fill="var(--lavender)" opacity=".55" />)}
        <rect y="136" width="400" height="38" fill="var(--sky-wash)" />
        <rect y="136" width="400" height="38" fill="var(--lavender)" opacity=".25" />
        {[145, 153, 161, 168].map((y, i) => <path key={y} d={`M${30 + i * 40} ${y}h${90 - i * 8}M${240 - i * 20} ${y}h${80}`} stroke="var(--ivory)" strokeOpacity=".7" strokeWidth="1.2" />)}
        <rect y="168" width="400" height="6" fill="var(--ivory)" /><rect y="194" width="400" height="6" fill="var(--ivory)" />
        {Array.from({ length: 11 }, (_, i) => <g key={i}><rect x={i * 38 - 3} y="164" width="8" height="34" fill="var(--ivory)" /><circle cx={i * 38 + 1} cy="162" r="5" fill="var(--ivory)" stroke="var(--coral)" strokeOpacity=".3" /></g>)}
        {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${i * 38 + 8} 194c0-14 24-14 24 0`} fill="none" stroke="var(--coral)" strokeOpacity=".35" />)}
      </svg>
      <div className="scene-floor" />
      <svg className="scene-top" viewBox="0 0 400 130" preserveAspectRatio="xMidYMin slice">
        {strands.map(s => <g key={s.x}><line x1={s.x} y1="24" x2={s.x} y2={24 + s.len} stroke="var(--ivory)" strokeWidth="4" strokeLinecap="round" strokeDasharray="0 6" /><circle cx={s.x} cy={28 + s.len} r="3.5" fill="var(--coral)" /></g>)}
        {topPts.map((p, i) => <Leaf key={'l' + i} x={p.x + 6} y={p.y + 8} a={(i * 47) % 180} />)}
        {topPts.map((p, i) => <Bloom key={i} x={p.x} y={p.y} r={p.r} c={cols[i % 5]} />)}
      </svg>
      <svg className="scene-bottom" viewBox="0 0 400 130" preserveAspectRatio="xMidYMax slice">
        {botPts.map((p, i) => <g key={i}><Leaf x={p.x + 8} y={p.y + 6} a={(i * 53) % 180} /><Leaf x={400 - p.x - 8} y={p.y + 6} a={(i * 71) % 180} /></g>)}
        {botPts.map((p, i) => <g key={i}><Bloom x={p.x} y={p.y} r={p.r} c={cols[i % 5]} /><Bloom x={400 - p.x} y={p.y} r={p.r} c={cols[(i + 2) % 5]} /></g>)}
      </svg>
    </div>
  );
}
