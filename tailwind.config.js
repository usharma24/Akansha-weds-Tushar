const c=n=>`var(--${n})`;
export default{content:['./index.html','./src/**/*.{ts,tsx}'],theme:{extend:{colors:{paper:c('paper'),ink:c('ink'),muted:c('muted'),accent:c('accent'),gold:c('gold'),line:c('line')},
fontFamily:{display:['"Playfair Display"','Georgia','serif'],body:['"DM Sans"','sans-serif']}}}};
