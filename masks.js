// 12 máscaras venezianas em SVG, 2 versões de cor cada. Veludo e verniz, contorno a ouro, pedras e plumas.
const EYE='M36 74Q58 50 84 78Q60 94 36 74Z', BASE='M100 48C82 38 40 32 12 46C8 72 22 106 52 110C74 112 90 100 100 94Z';
const OU='url(#ouro)';
export const DEFS=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<linearGradient id="ouro" x1="0" y1="0" x2=".35" y2="1"><stop offset="0" stop-color="#fff7d6"/><stop offset=".3" stop-color="#f2c65c"/><stop offset=".55" stop-color="#a5661a"/><stop offset=".78" stop-color="#ffdf8c"/><stop offset="1" stop-color="#b87a24"/></linearGradient>
<linearGradient id="luz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".32" stop-color="#fff" stop-opacity=".08"/><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></linearGradient>
<radialGradient id="gema" cx=".35" cy=".28" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".25" stop-color="#ff8fb0"/><stop offset=".6" stop-color="#d3103f"/><stop offset="1" stop-color="#4d0216"/></radialGradient>
<radialGradient id="gemv" cx=".35" cy=".28" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".25" stop-color="#8ff5d3"/><stop offset=".6" stop-color="#0a9c74"/><stop offset="1" stop-color="#013326"/></radialGradient>
<radialGradient id="olho" cx=".5" cy=".9" r=".9"><stop offset="0" stop-color="#3b1030"/><stop offset="1" stop-color="#0b0209"/></radialGradient></defs></svg>`;
const T=(d,f)=>`<path d="${d}" fill="${f}"/>`;
const M=(d,f,w=2.4)=>T(d,f)+T(d,'url(#luz)')+`<path d="${d}" fill="none" stroke="${OU}" stroke-width="${w}" stroke-linejoin="round"/>`; // peça de veludo debruada
const O=(x,y,r,f=OU)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const L=(d,w=2.2,c=OU)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const olho=(w=3.4)=>T(EYE,'url(#olho)')+L('M36 74Q58 50 84 78Q60 94 36 74Z',w)+L('M30 76Q56 38 92 80',1.6);
const fil=L('M22 56C34 44 50 46 50 54C50 60 41 60 41 55M20 86C28 100 44 106 54 100C60 96 55 90 50 94M78 104C70 108 62 104 64 99',1.7)+O(20,66,1.8)+O(21,73,1.8)+O(24,80,1.8);
const pl=(x,y,r,l,c)=>{const n=[.25,.38,.5,.62,.74,.86];return `<g transform="translate(${x} ${y}) rotate(${r})">${T(`M0 0C-${l*.24} -${l*.3} -${l*.2} -${l*.82} ${l*.1} -${l}C${l*.3} -${l*.74} ${l*.22} -${l*.3} 0 0Z`,c)}${T(`M0 0C-${l*.24} -${l*.3} -${l*.2} -${l*.82} ${l*.1} -${l}C${l*.3} -${l*.74} ${l*.22} -${l*.3} 0 0Z`,'url(#luz)')}${n.map(k=>L(`M${l*.05*k} -${l*k}L-${l*.14*Math.sin(k*3.1)} -${l*(k+.07)}M${l*.05*k} -${l*k}L${l*.2*Math.sin(k*3.1)} -${l*(k+.07)}`,.9,'#00000040')).join('')}${L(`M0 0Q-2 -${l*.5} ${l*.08} -${l*.94}`,1.5)}</g>`};
const gema=(x,y,r,g='gema')=>O(x,y,r+2.4)+O(x,y,r,`url(#${g})`);
// cada forma devolve [atrás, metade esquerda, centro]
const S=[
 ['Colombina',(a,b)=>[pl(100,50,-52,64,b)+pl(100,50,52,64,b)+pl(100,50,-27,82,a)+pl(100,50,27,82,a)+pl(100,52,0,94,b),M(BASE,a)+fil+olho(),gema(100,50,8)]],
 ['Gato',(a,b)=>['',M('M14 58L16 -4L66 42Z',a)+T('M23 40L24 14L48 37Z',b)+M(BASE,a)+fil+olho()+L('M62 104L20 118M66 110L34 130',1.8),M('M90 86L110 86L100 99Z',b,1.6)+gema(100,56,5)]],
 ['Borboleta',(a,b)=>['',M('M100 52C84 6 18 -14 0 12C-6 46 14 64 22 70C6 92 28 136 60 126C86 118 94 100 100 92Z',a)+M('M90 46C74 14 28 2 14 20C12 38 26 50 34 52C50 36 72 40 90 46Z',b,1.4)+L('M20 24L46 40M34 14L58 38M54 14L72 40',1.2)+O(38,108,8,b)+O(38,108,4)+O(60,112,4)+olho()+L('M97 48C94 26 88 8 74 -6',2)+O(73,-7,3.4),gema(100,52,5.5,'gemv')]],
 ['Médico da peste',(a,b)=>[pl(78,40,-30,62,b)+pl(122,40,30,62,b),M('M100 34C66 26 24 36 18 66C18 96 56 98 80 100L100 146Z',a)+O(58,72,27)+O(58,72,23,b)+olho(2.4)+O(36,54,2)+O(80,54,2)+O(34,90,2)+L('M100 108L90 108M100 119L94 119M100 130L97 130',1.8),gema(100,44,5)]],
 ['Arlequim',(a,b)=>['',M('M14 56C-6 12 36 -16 64 4C46 12 52 36 74 46Z',b)+O(64,3,8)+O(62,1,2.6,'#fff')+M(BASE,a)+T('M100 48C92 44 84 42 78 41L88 70L78 105C88 102 94 97 100 94Z',b)+T('M20 60L28 46L36 60L28 76Z',b)+T('M22 84L30 78L36 92L31 100Z',b)+olho(),gema(100,54,6,'gemv')]],
 ['Sol',(a,b)=>['',M('M8 46L-4 16L30 34L30 -4L54 30L68 -14L82 34L100 -8L100 60L20 70L-8 78L16 86L4 110L34 104Z',OU,1)+M(BASE,a)+fil+olho(),gema(100,54,7)]],
 ['Raposa',(a,b)=>['',M('M100 54L72 42L16 -6L13 62C22 92 62 96 100 140Z',a)+T('M27 38L25 12L52 37Z',b)+T('M15 66C24 93 62 97 100 139L100 106C82 98 60 98 44 92C30 86 20 78 15 66Z',b)+olho()+L('M30 104L4 110M36 110L12 122',1.4),O(100,136,6.5,'#1a0412')+gema(100,60,4.5,'gemv')]],
 ['Coruja',(a,b)=>[pl(24,40,-34,52,b)+pl(176,40,34,52,b),M('M8 12C34 26 74 30 100 50L100 98C80 118 30 120 14 90C6 66 12 36 8 12Z',a)+[30,44,58].map(x=>L(`M${x-6} 106q6 7 12 0`,1.4)).join('')+O(58,73,32)+O(58,73,28.5,b)+olho(2.4),M('M90 78L110 78L100 112Z',OU,1)+gema(100,56,5)]],
 ['Touro',(a,b)=>['',M('M26 50C-10 44 -10 2 14 -10C12 18 34 28 58 38Z',b)+M(BASE,a)+fil+olho(),L('M100 98C84 98 84 118 100 118C116 118 116 98 100 98',4)+gema(100,54,6)]],
 ['Lua',(a,b)=>[pl(100,48,-40,60,b)+pl(100,48,40,60,b),M(BASE,a)+fil+olho()+O(18,102,3)+O(28,112,2.2),M('M100 -30C76 -26 70 6 92 18C108 24 122 14 124 2C112 12 94 4 96 -12C96 -20 98 -26 100 -30Z',OU,1)+gema(100,52,6,'gemv')]],
 ['Volto',(a,b)=>[pl(56,14,-34,56,b)+pl(144,14,34,56,b)+pl(78,8,-12,60,b)+pl(122,8,12,60,b),M('M100 2C52 0 22 26 24 72C26 112 64 142 100 142Z',a)+T('M100 3C84 3 72 7 62 11L100 50Z',b)+L('M62 11L100 50M34 58Q58 40 88 58',2)+T(EYE,'url(#olho)')+L(EYE,2.4)+L('M30 88C36 98 46 96 44 90M28 78C24 86 30 94 34 92',1.5),T('M80 116C86 108 94 107 100 112C106 107 114 108 120 116C112 126 88 126 80 116Z',b)+gema(100,24,6)]],
 ['Pavão',(a,b)=>[[[-82,6,58],[-58,18,34],[-34,42,12],[-11,76,0],[11,124,0],[34,158,12],[58,182,34],[82,194,58]].map(([r,x,y])=>`<g transform="translate(${x} ${y+6}) rotate(${r})">${M('M0 34C-20 10 -18 -34 0 -40C18 -34 20 10 0 34Z',a,1.4)}<ellipse rx="10" ry="13" cy="-14" fill="${OU}"/><ellipse rx="7" ry="9" cy="-13" fill="${b}"/><ellipse rx="3.4" ry="4.6" cy="-11" fill="#0b0f3a"/></g>`).join(''),M('M100 58C82 48 40 42 14 54C10 78 24 108 54 112C76 114 90 104 100 98Z',a)+fil+olho(),gema(100,60,7,'gemv')]]
];
export const CORES=[['#c1123f','#1a1a2e'],['#17101f','#e8a0b8'],['#1546c9','#19c3d6'],['#f1e6d2','#8c0f2c'],['#c1123f','#0b7a63'],['#d9541e','#ffcf5a'],['#c9531a','#fbe9cf'],['#5b3a20','#e2b877'],['#7d0f26','#e9dcc2'],['#1f2f86','#a9bfff'],['#f6eee0','#c1123f'],['#087a6b','#1d5fe0'],
['#0b7a63','#f3e7c8'],['#f0d9df','#b0144a'],['#d98a12','#8c0f2c'],['#101321','#3d6bd8'],['#1d3fae','#d81b6a'],['#8c0f2c','#ffcf5a'],['#5c1fa0','#f3d9ff'],['#dfe6f5','#3355b8'],['#17101f','#c1123f'],['#0a6f86','#bff3ff'],['#e6b63c','#0b5b4c'],['#a01367','#19c3a6']];
export const nMasks=24, maskName=i=>S[i%12][0];
export function mask(i,cls=''){i=((i|0)%24+24)%24;const [f,h,c]=S[i%12][1](...CORES[i]);
 return `<svg class="mask ${cls}" viewBox="-22 -50 244 200" aria-hidden="true">${f}${h}<g transform="translate(199.6) scale(-1 1)">${h}</g>${c}</svg>`}
