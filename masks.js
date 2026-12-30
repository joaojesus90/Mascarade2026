// 12 máscaras venezianas em SVG, cada uma em 2 cores. Desenha-se a metade esquerda e espelha-se.
const EYE='M36 74Q58 50 84 78Q60 94 36 74Z', BASE='M100 48C82 38 40 32 12 46C8 72 22 106 52 110C74 112 90 100 100 94Z';
const P=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`, O=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const L=(d,c,w=4)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const ring=c=>L('M30 73Q58 40 90 79Q60 102 30 73Z',c,4);
const S=[
 ['Colombina',(a,b)=>P(BASE,a)+ring(b)+L('M18 52C36 40 74 42 100 56',b,3)+O(18,60,3.5,b)+O(22,74,3.5,b)+O(29,88,3.5,b)+O(40,99,3.5,b)+O(56,103,3.5,b)],
 ['Gato',(a,b)=>P('M14 60L18 4L64 40Z',a)+P('M24 42L26 20L48 38Z',b)+P(BASE,a)+ring(b)+P('M88 88L100 88L100 100Z',b)+L('M60 104L22 116M64 110L34 128',b,3)],
 ['Borboleta',(a,b)=>P('M100 52C84 6 18 -4 4 18C-2 48 14 64 22 70C10 92 30 132 60 124C86 116 94 100 100 92Z',a)+P('M88 44C74 18 30 8 16 24C14 40 26 50 34 52C50 36 70 40 88 44Z',b)+O(38,106,9,b)+O(60,110,5,b)+L('M97 48C94 30 90 20 80 12',b,3)],
 ['Médico da peste',(a,b)=>P('M100 34C66 26 24 36 18 66C18 96 56 98 80 100L100 140Z',a)+O(58,70,24,b)+L('M100 104L90 104M100 116L94 116M80 100L84 92',b,3)],
 ['Arlequim',(a,b)=>P('M14 56C-2 14 40 -4 62 8C46 14 52 36 70 44Z',b)+O(62,10,8,a)+P(BASE,a)+P('M100 48C92 44 84 42 78 41L88 70L78 104C88 102 94 97 100 94Z',b)+P('M20 60L28 46L36 60L28 76Z',b)],
 ['Sol',(a,b)=>P('M8 46L0 18L30 34L34 4L56 32L70 0L82 36L100 6L100 60L20 70Z M10 60L-4 78L16 84L8 106L32 104Z',b)+P(BASE,a)+ring(b)],
 ['Raposa',(a,b)=>P('M100 54L70 42L18 2L14 62C22 92 62 96 100 136Z',a)+P('M28 40L27 18L52 38Z',b)+P('M15 64C24 92 62 96 100 136L100 104C82 96 60 96 44 90C30 84 20 74 15 64Z',b)+O(100,132,6,'#2a0619')],
 ['Coruja',(a,b)=>P('M10 20C34 26 74 30 100 50L100 96C80 116 30 118 14 88C6 66 14 40 10 20Z',a)+O(58,72,33,b)+O(58,72,26,a)+P('M100 78L88 90L100 116Z',b)],
 ['Touro',(a,b)=>P('M26 50C-6 44 -6 10 14 0C12 22 34 28 56 38Z',b)+P(BASE,a)+ring(b)+L('M100 96C90 96 84 104 90 112C94 116 98 116 100 116',b,5)],
 ['Lua',(a,b)=>P(BASE,a)+P('M56 36C30 34 20 12 38 0C36 16 48 24 66 20C66 28 62 34 56 36Z',b)+P('M100 12L104 26L118 26L107 35L111 48L100 40Z M100 12L96 26L82 26L93 35L89 48L100 40Z',b)+ring(b)+O(22,96,4,b)+O(34,108,3,b)],
 ['Volto',(a,b)=>P('M100 2C52 0 22 26 24 72C26 112 64 140 100 140Z',a)+P('M100 2C84 2 72 6 62 10L100 46Z',b)+P('M100 112C94 106 86 108 80 114C86 122 94 124 100 124Z',b)+L('M34 58Q58 38 86 60',b,4)],
 ['Pavão',(a,b)=>[[-78,8,60],[-52,22,28],[-26,50,8],[-4,86,0]].map(([r,x,y])=>`<g transform="translate(${x} ${y+14}) rotate(${r})"><ellipse rx="15" ry="24" fill="${b}"/><circle r="8" cy="-6" fill="${a}"/></g>`).join('')+P('M100 58C82 48 40 42 18 54C14 76 26 106 54 110C76 112 90 102 100 96Z',a)+O(24,66,3,b)+O(28,80,3,b)]
];
export const CORES=[['#ff5f8f','#fff1dc'],['#1d1030','#ffb52e'],['#2f56e0','#8fe3ff'],['#fff1dc','#a3123f'],['#e3173e','#ffcf4a'],['#ff7a1f','#ffd95c'],['#f2672a','#fff1dc'],['#8a5a3c','#ffd9a0'],['#a3123f','#ffb7c9'],['#3a2a8c','#e9e2ff'],['#fbf3e6','#e3173e'],['#0f8f86','#ffcf4a'],
['#0fb5a6','#fff1dc'],['#ff9ab6','#7a0f36'],['#ffb52e','#e3173e'],['#26324f','#8fe3ff'],['#2f56e0','#ffb7c9'],['#fff1dc','#ff7a1f'],['#7b3fd1','#ffd95c'],['#dfe9ff','#2f56e0'],['#1d1030','#ff5f8f'],['#8fe3ff','#1d3fae'],['#ffd95c','#0f8f86'],['#ff5f8f','#3a2a8c']];
export const nMasks=24, maskName=i=>S[i%12][0];
export function mask(i,cls=''){i=((i|0)%24+24)%24;const [a,b]=CORES[i],h=S[i%12][1](a,b)+P(EYE,'var(--eye,#2a0619)');
 return `<svg class="mask ${cls}" viewBox="-14 -14 228 162" aria-hidden="true">${h}<g transform="translate(199.3) scale(-1 1)">${h}</g></svg>`}
