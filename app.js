import { D, REIS, DESEJOS } from './content.js';
import { mask, nMasks, maskName, DEFS } from './masks.js';
import { ceu, rebenta } from './fx.js';
import { Net } from './net.js';

document.body.insertAdjacentHTML('afterbegin',DEFS);
const $=s=>document.querySelector(s), app=$('#app'), over=$('#over'), fx=$('#fx');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Math.random().toString(36).slice(2,9);
const shuf=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const store=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k));v===null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch{return null}};
const lista=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' e '+a.at(-1);
const plural=(n,s,p)=>n+' '+(n===1?s:p);
const FORMA=[['#c1123f','#fff3dc','<path d="M17 2L32 32H2Z"/>'],['#2b62e6','#fff3dc','<path d="M17 1L33 17L17 33L1 17Z"/>'],['#f2c65c','#17040d','<circle cx="17" cy="17" r="15"/>'],['#0b8f74','#fff3dc','<path d="M3 3h28v28H3z"/>']];
const forma=i=>`<svg viewBox="0 0 34 34" fill="currentColor" aria-hidden="true">${FORMA[i][2]}</svg>`;
const SALA=/^[A-HJ-NP-Z2-9]{5}$/;

// ---------- som ----------
let ac=null,som=true;
const audio=()=>{try{ac??=new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume()}catch{}};
function nota(f,t=0,d=.15,v=.2,tipo='triangle',f2){if(!ac||!som)return;const o=ac.createOscillator(),g=ac.createGain(),s=ac.currentTime+t;o.type=tipo;o.frequency.setValueAtTime(f,s);if(f2)o.frequency.exponentialRampToValueAtTime(f2,s+d);g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(v,s+.01);g.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(g).connect(ac.destination);o.start(s);o.stop(s+d+.05)}
const SOM={toque:()=>nota(520,0,.08,.12),tic:()=>nota(1100,0,.05,.16,'square'),entra:()=>{nota(523,0,.12);nota(784,.1,.18)},certo:()=>[523,659,784,1047].forEach((f,i)=>nota(f,i*.09,.22,.2)),
 fogo(){if(!ac||!som)return;const n=ac.createBufferSource(),b=ac.createBuffer(1,ac.sampleRate*.9,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/d.length)**2*(Math.random()<.02?1.6:.5);const l=ac.createBiquadFilter(),g=ac.createGain();l.type='bandpass';l.frequency.value=900;l.Q.value=.6;g.gain.value=.5;n.buffer=b;n.connect(l).connect(g).connect(ac.destination);n.start()},
 bum(){if(!ac||!som)return;const n=ac.createBufferSource(),b=ac.createBuffer(1,ac.sampleRate*1.3,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length)**2;const l=ac.createBiquadFilter(),g=ac.createGain();l.type='lowpass';l.frequency.value=700;g.gain.value=1;n.buffer=b;n.connect(l).connect(g).connect(ac.destination);n.start();nota(120,0,.8,.7,'sine',35)},
 sino:()=>{nota(392,0,2.4,.35,'sine');nota(784,0,1.6,.15,'sine');nota(1180,0,.9,.07,'sine')}};
function confetis(n=90){confetis.em=Date.now();for(let i=0;i<5;i++)setTimeout(()=>rebenta(),i*260);const c=['#fff3c4','#f2c65c','#b87a24','#ffe39a','#d3103f','#f2c65c'];fx.innerHTML=Array.from({length:n},(_,i)=>`<i style="left:${Math.random()*100}%;background:${c[i%6]};--dx:${Math.random()*160-80}px;animation-duration:${2.4+Math.random()*2.6}s;animation-delay:${Math.random()*.9}s"></i>`).join('');clearTimeout(confetis.t);confetis.t=setTimeout(()=>fx.innerHTML='',6500)}
let trava=null;const acordado=async()=>{try{if(document.visibilityState==='visible'&&(!trava||trava.released))trava=await navigator.wakeLock?.request('screen')}catch{}};

// Desenha só quando o ecrã muda; dentro do mesmo ecrã atualiza apenas as zonas [data-live].
let chave='';
function draw(k,html){if(k!==chave){chave=k;if(confetis.em&&Date.now()-confetis.em>400){fx.innerHTML='';confetis.em=0}app.innerHTML=html;document.body.style.setProperty('--c',app.firstElementChild.style.getPropertyValue('--c')||'#4a0d2c');scrollTo(0,0);return}
 const t=document.createElement('template');t.innerHTML=html;
 t.content.querySelectorAll('[data-live]').forEach(n=>{const v=app.querySelector(`[data-live="${n.dataset.live}"]`);if(v&&v.innerHTML!==n.innerHTML)v.innerHTML=n.innerHTML})}

const JOGOS={
 ring:{n:'Ring of Fire',m:8,c:'#b3240c',d:'O mítico. Não quebrem o círculo.',r:['Um copo vazio no centro, as cartas em círculo à volta dele.','À vez, cada pessoa toca numa carta e cumpre a regra.','Quem tirar o quarto rei bebe o copo do centro.']},
 sem:{n:'Sem parar',m:5,c:'#a1164f',d:'O tablet manda, vocês cumprem.',nomes:3,r:['Desafios rápidos com os vossos nomes, uns atrás dos outros.','Alguns ficam ativos durante várias rondas. O tablet avisa quando acabam.','Quem recusar bebe três goles.']},
 nunca:{n:'Eu nunca',m:0,c:'#8f0f35',d:'Quem já fez, bebe.',r:['O tablet diz o que "eu nunca" fiz.','Quem já fez bebe um gole. Sem mentiras.','O grupo pode exigir a história.']},
 prov:{n:'Quem é mais provável',m:7,c:'#8a5207',d:'O grupo vota em segredo.',tel:3,r:['Sai uma frase e cada um vota em quem lhe parece mais provável.','Os votos são secretos.','Quem tiver mais votos bebe dois goles.']},
 baile:{n:'Por trás da máscara',m:11,c:'#075e52',d:'Confissões anónimas. Quem escreveu?',tel:3,r:['Todos respondem à mesma pergunta no telemóvel, em segredo.','O tablet mostra até quatro respostas. O grupo vota em quem escreveu cada uma.','Quem falhar bebe um gole. Se ninguém acertar, o autor distribui três.']},
 cav:{n:'A corrida',m:21,c:'#1b6636',d:'Escolhe um naipe e aposta goles.',r:['Antes da partida, cada um escolhe um naipe e diz em voz alta quantos goles aposta.','Cada carta virada faz avançar a máscara desse naipe.','Quem apostou no vencedor distribui os goles que apostou. Os outros bebem os seus.']},
 roda:{n:'Verdade ou consequência',m:4,c:'#7c1230',d:'A roda escolhe a vítima.',nomes:2,r:['A roda escolhe a vítima.','A vítima escolhe verdade ou consequência.','Quem recusar bebe três goles.']},
 bomba:{n:'A bomba',m:20,c:'#a63e08',d:'Responde e passa o tablet.',r:['Sai um tema e a bomba começa a contar.','Diz um exemplo em voz alta e passa o tablet à pessoa do lado.','Quem o tiver na mão quando rebentar bebe dois goles.']},
 imp:{n:'O impostor',m:1,c:'#3c1a5e',d:'Todos sabem a palavra, menos um.',tel:3,r:['Cada telemóvel mostra a palavra secreta. O impostor não vê nada.','À vez, digam uma palavra relacionada, sem dar demasiado nas vistas.','Depois votam. Com nove ou mais pessoas há dois impostores e cada um escolhe dois nomes. Impostor apanhado bebe três goles.']},
 quiz:{n:'O quiz',m:9,c:'#173a9c',d:'Dez perguntas, vinte segundos.',tel:2,r:['A pergunta aparece no tablet, a resposta dá-se no telemóvel.','Quanto mais depressa, mais pontos.','Quem errar bebe um gole.']}
};
const VER=8, CREME='#fff3dc', NIVEIS=['Crescendo','Suave','Picante','Sem filtros'];
const chama=(on)=>`<svg class="chama ${on?'on':''}" viewBox="0 0 24 30" aria-hidden="true"><path d="M12 0C14 7 22 10 22 19A10 10 0 0 1 2 19C2 14 5 12 6 8C8 10 9 11 9 13C12 10 13 5 12 0Z"/></svg>`;

/* =====================================================  TABLET  ===================================================== */
let S,net,ligado=0,qrs='',seen={},bots=null;
const vazio=()=>({room:Array.from({length:5},()=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.random()*32|0]).join(''),ps:[],out:[],nivel:0,n:0,tn:Date.now(),som:1,used:{},G:null,agua:Date.now(),v:0});
const J=id=>S.ps.find(p=>p.id===id), nome=id=>esc(J(id)?.n||'?');
const tels=()=>S.ps.filter(p=>!p.x&&(p.f||0)<2);
const avatar=(p,cls='')=>`<div class="${cls}">${mask(p.m)}<span>${esc(p.n)}</span></div>`;
const save=()=>store('mascarade.tablet3',S);
// O crescendo: começa suave e aquece com o número de cartas que saem. Também se pode fixar o nível à mão.
const nivel=()=>S.nivel||(S.n<10?1:S.n<26?2:3);
function tira(k){let q=k;if(D[k+'2']||D[k+'3']){const a=nivel();if(Date.now()-S.tn>3*36e5)S.n=0;S.tn=Date.now();S.n++;const v=nivel(),x=Math.random();if(v>a&&!S.nivel)setTimeout(()=>aquece(v),700);
  const L=v===1?1:v===2?(x<.65?2:1):(x<.6?3:x<.92?2:1);for(let l=L;l>1;l--)if(D[k+l]){q=k+l;break}}
 let u=S.used[q];if(!u?.length)u=S.used[q]=shuf(D[q].map((_,i)=>i));return D[q][u.pop()]??tira(k)}
function aquece(v){if(!S.G)return;SOM.fogo();const e=document.createElement('div');e.className='sobe';e.setAttribute('role','status');e.innerHTML=`<div>${chama(1)}${chama(v>1)}${chama(v>2)}</div><h2>A temperatura subiu</h2><p>${v===2?'Agora fica picante.':'A partir daqui, sem filtros.'}</p>`;document.body.append(e);e.onclick=()=>e.remove();setTimeout(()=>e.remove(),3200)}

let pubT=0;
function pub(){save();if(pubT)return;pubT=setTimeout(()=>{pubT=0;S.v=Math.max(S.v+1,Date.now());const G=S.G,o={v:S.v,ver:VER,ps:S.ps.map(p=>[p.id,p.n,p.m,p.x?1:0]),out:S.out.slice(-20),g:{t:G?.t||'',ph:G?.ph||'',rid:G?.rid||'',done:G?.A?Object.keys(G.A):[],...(G?.pub||{})}};net?.send(o);bots?.(o)},250)}
const ui=()=>{render();pub()};

function recebe(m){ // cada mensagem do telemóvel traz tudo: quem é e a última resposta
 if(!m||typeof m.id!=='string'||!/^[a-z0-9]{4,12}$/.test(m.id)||S.out.includes(m.id)||m.s<=(seen[m.id]||0))return;seen[m.id]=m.s;
 let p=J(m.id);
 if(!p){if(S.ps.length>=30)return;p={id:m.id};S.ps.push(p);SOM.entra()}
 p.n=String(m.n||'').trim().slice(0,14)||'Mistério';p.m=(m.m|0)%nMasks;p.f=0;
 const G=S.G;
 if(G?.A&&m.rid===G.rid&&m.val!==undefined&&!G.fechado){const novo=!(p.id in G.A);G.A[p.id]={val:Array.isArray(m.val)?[...new Set(m.val.map(String))].slice(0,2):typeof m.val==='string'?m.val.slice(0,120):m.val,ms:Math.max(0,+m.ms||0)};if(novo)SOM.toque();
  if(tels().every(q=>G.A[q.id])){const r=G.rid;clearTimeout(G_t);G_t=setTimeout(()=>S.G?.rid===r&&!S.G.fechado&&avanca(),G.ph==='w'?1800:900)}}
 ui()}
let G_t=0;
function ronda(ph,seg,pubx={}){const G=S.G;Object.assign(G,{ph,rid:uid(),A:{},fechado:false,fim:seg?Date.now()+seg*1000:0,seg,pub:pubx});ui()}
function fecha(){const G=S.G;G.fechado=true;G.fim=0;for(const p of S.ps)if(!p.x)p.f=G.A[p.id]?0:(p.f||0)+1}
function mostra(ph,pubx={}){const G=S.G;Object.assign(G,{ph,rid:uid(),pub:pubx,fim:0,fechado:true});ui()}

const conta=(A)=>{const c={};for(const a of Object.values(A))for(const v of [].concat(a.val))if(v)c[v]=(c[v]||0)+1;return Object.entries(c).filter(([id])=>J(id)).sort((a,b)=>b[1]-a[1])};

const PASSO={ // o que acontece ao carregar no botão principal (ou ao acabar o tempo)
 nunca(){S.G.q=tira('nunca');S.G.i=(S.G.i||0)+1;S.G.ph='q';ui()},
ring(){const G=S.G;if(!G.r||!G.r.some(Boolean)){G.r=shuf(['♠','♥','♣','♦'].flatMap(n=>Object.keys(REIS).map(v=>[v,n])));G.k=0;G.c=null;G.vez=-1;G.regras=[];G.par=[];G.dama=null}G.ph='q';ui()},
 sem(){const G=S.G;G.i=(G.i||0)+1;G.vir=G.vir||[];const f=G.vir.find(v=>v.ate<=G.i);if(f){G.vir=G.vir.filter(v=>v!==f);G.q=f.fim;G.tipo='fim'}else{const t=tira('sem'),[a,b]=shuf(S.ps),p=x=>x.replaceAll('{a}',a?.n||'Alguém').replaceAll('{b}',b?.n||'outra pessoa');G.q=p(t[0]);G.tipo=t[1]?'vir':'';if(t[1])G.vir.push({t:p(t[0]),fim:p(t[2]),ate:G.i+t[1]+1})}G.ph='q';ui()},
 cav(){const G=S.G;if(G.ph==='on')return;G.pos=[0,0,0,0];G.cerca=[null,null,null,null,null];G.car=null;G.ganha=null;G.ph='q';ui()},
  bomba(){const G=S.G;if(G.ph==='on')return;G.q=tira('bomba');G.ph='q';ui()},
 roda(){S.G.ph='roda';S.G.vit=null;S.G.q=null;ui()},
 quiz(){const G=S.G;
  if(G.ph==='q'){fecha();const res={},ganho={};for(const p of S.ps.filter(p=>!p.x)){const a=G.A[p.id],ok=a&&a.val===G.ok;const pts=ok?Math.round(500+500*Math.max(0,1-a.ms/20000)):0;G.pts[p.id]=(G.pts[p.id]||0)+pts;ganho[p.id]=[ok?1:0,pts,!!a]}
   const rank=Object.entries(G.pts).sort((a,b)=>b[1]-a[1]);rank.forEach(([id,t],i)=>res[id]=[...(ganho[id]||[0,0,false]),t,i+1]);SOM.certo();return mostra('r',{ok:G.ok,res,ult:G.i>=10})}
  if(G.i>=10){SOM.certo();confetis();const r=Object.entries(G.pts).filter(([id])=>J(id)).sort((a,b)=>b[1]-a[1]);G.rank=r;return mostra('fim',{rank:r.map(x=>x[0])})}
  if(G.ph==='intro'||G.ph==='fim'){G.i=0;G.pts={}}
  const q=tira('quiz'),o=shuf([0,1,2,3]);G.i++;G.q=q[0];G.o=o.map(i=>q[i+1]);G.ok=o.indexOf(0);ronda('q',20,{q:G.q,o:G.o,i:G.i})},
 prov(){const G=S.G;if(G.ph==='v'){fecha();const c=conta(G.A);G.c=c;const max=c[0]?.[1];G.top=c.filter(x=>x[1]===max).map(x=>x[0]);SOM.certo();return mostra('r',{votos:Object.fromEntries(c),top:G.top})}
  G.q=tira('provavel');G.i=(G.i||0)+1;ronda('v',40,{q:G.q})},
 baile(){const G=S.G;
  if(G.ph==='w'){fecha();G.fila=shuf(Object.entries(G.A).filter(([,a])=>String(a.val).trim()).map(([id,a])=>[id,String(a.val).trim()])).slice(0,4);G.n=G.fila.length;G.j=0;if(!G.n){G.ph='r';return PASSO.baile()}}
  if(G.ph==='v'){fecha();const [id]=G.cur;G.certos=Object.entries(G.A).filter(([p,a])=>p!==id&&a.val===id).map(x=>x[0]);G.falhas=Object.entries(G.A).filter(([p,a])=>p!==id&&a.val&&a.val!==id).map(x=>x[0]);SOM.certo();return mostra('r',{autor:id,certos:G.certos,falhas:G.falhas})}
  if(G.fila?.length){G.cur=G.fila.shift();G.j++;return ronda('v',40,{a:G.cur[1],q:G.q,autor:G.cur[0]})}
  G.q=tira('baile');G.fila=null;ronda('w',90,{q:G.q})},
 imp(){const G=S.G;
  if(G.ph==='ver'){clearTimeout(G_t);G.ordem=shuf(G.quem);return mostra('fala',{papel:G.papel,tema:'segredo'})}
  if(G.ph==='fala')return ronda('v',75,{quem:G.quem,n:G.imps.length});
  if(G.ph==='v'){fecha();const c=conta(G.A),n=G.imps.length,lim=c[n-1]?.[1]??1,acima=c.filter(x=>x[1]>lim),igual=c.filter(x=>x[1]===lim); // os n mais votados; um empate no último lugar salva os empatados
  G.c=c;G.top=(acima.length+igual.length<=n?[...acima,...igual]:acima).map(x=>x[0]);G.ap=G.imps.filter(x=>G.top.includes(x));SOM.certo();if(G.ap.length)confetis(50);return mostra('r',{imps:G.imps,palavra:G.pal,apanhado:G.ap.length===n,ap:G.ap,quem:G.quem})}
  const [pal,tema]=tira('impostor'),t=shuf(tels().map(p=>p.id)),n=t.length>=9?2:1;Object.assign(G,{pal,tema,quem:t,imps:t.slice(0,n),i:(G.i||0)+1});
  G.papel=Object.fromEntries(t.map(id=>[id,G.imps.includes(id)?'':pal]));ronda('ver',0,{papel:G.papel,tema:'segredo'})}
};
const avanca=()=>{const G=S.G;if(!G)return;if(Date.now()-S.agua>45*6e4&&G.ph!=='intro'&&G.fechado!==false&&G.ph!=='on'){S.agua=Date.now();save();return pausaAgua()}PASSO[G.t]()};
function pausaAgua(){SOM.sino();over.innerHTML=`<div class="cx"><h2>Pausa para água</h2><p class="sub">Um copo de água para cada pessoa. O jogo espera por vocês.</p><button class="b" data-a="fecha-agua">Já bebemos, continuar</button></div>`}

// bomba
let pav=0;
function acende(){const G=S.G,dur=18e3+Math.random()*34e3,t0=Date.now();G.ph='on';render();const passo=()=>{if(S.G!==G||G.ph!=='on')return;const x=(Date.now()-t0)/dur;if(x>=1){G.ph='bum';SOM.bum();navigator.vibrate?.(500);document.body.animate?.([{filter:'invert(1)'},{filter:'none'}],{duration:380});return render()}SOM.tic();pav=setTimeout(passo,820-560*x+Math.random()*120)};clearTimeout(pav);passo()}

// ring of fire
function carta(i){const G=S.G;i=+i;if(!G?.r?.[i])return;if(Date.now()-S.agua>45*6e4){S.agua=Date.now();return pausaAgua()}G.c=G.r[i];G.r[i]=null;const n=S.ps.length;if(n)G.vez=(G.vez+1)%n;const v=G.c[0],p=S.ps[G.vez];if(v==='K'){G.k++;if(G.k===4){SOM.certo();confetis()}}if(v==='Q')G.dama=p?.n||'quem tirou a última dama';SOM.fogo();ui()}
// corrida de máscaras: a clássica corrida de cavalos com um baralho
const NAIPES=['♠','♥','♣','♦'],MC=[1,4,0,5];
function parte(){const G=S.G;G.ph='on';let b=shuf(NAIPES.flatMap((_,n)=>Array(12).fill(n)));render();const anda=()=>{if(S.G!==G||G.ph!=='on')return;if(!b.length)b=shuf(NAIPES.flatMap((_,n)=>Array(12).fill(n)));const n=b.pop();G.car=n;G.pos[n]++;SOM.toque();
  if(G.pos[n]>=6){G.ganha=n;G.ph='fim';SOM.certo();confetis();return render()}
  const min=Math.min(...G.pos),k=G.cerca.findIndex((c,i)=>c===null&&min>i);if(k>=0){const t=b.pop();if(t!==undefined){G.cerca[k]=t;setTimeout(()=>{if(S.G===G&&G.ph==='on'){G.pos[t]=Math.max(0,G.pos[t]-1);SOM.tic();render()}},650)}}
  render();setTimeout(anda,1150)};setTimeout(anda,700)}
// roda
let ang=0;
function gira(){const G=S.G,n=S.ps.length;if(n<2||G.gir)return;G.gir=true;const i=Math.random()*n|0,f=360/n,alvo=360-(i*f+f/2);ang=Math.ceil(ang/360)*360+360*5+alvo+(Math.random()-.5)*f*.6;const g=app.querySelector('.roda .g');if(g)g.style.transform=`rotate(${ang}deg)`;
 const b=app.querySelector('[data-a=gira]');if(b)b.disabled=true;for(let t=0,d=70;t<4300;t+=d,d*=1.09)setTimeout(()=>S.G===G&&SOM.tic(),t);
 setTimeout(()=>{G.gir=false;if(S.G!==G)return;G.vit=S.ps[i]?.id;G.ph='vit';SOM.certo();ui()},4800)}
function svgRoda(){const n=S.ps.length,f=2*Math.PI/n,c=['#c1123f','#17101f','#0b7a63','#e6b63c','#173a9c','#5c1fa0'],k=['#fff3dc','#fff3dc','#fff3dc','#17101f','#fff3dc','#fff3dc'],pt=a=>`${200+190*Math.sin(a)} ${200-190*Math.cos(a)}`;
 return `<div class="roda"><svg viewBox="0 0 400 400"><g class="g" style="transform:rotate(${ang%360}deg)"><circle cx="200" cy="200" r="207" fill="url(#ouro)"/><circle cx="200" cy="200" r="193" fill="#17101f"/>${S.ps.map((p,i)=>{let q=i%6;if(i===n-1&&q===0&&n>1)q=3;const a=(i+.5)*360/n;return `<path d="M200 200L${pt(i*f)}A190 190 0 0 1 ${pt((i+1)*f-.0001)}Z" fill="${c[q]}"/><text transform="rotate(${a} 200 200) translate(200 26) rotate(90)" dominant-baseline="middle" font-family="Outfit" font-weight="700" font-size="${n>14?14:18}" fill="${k[q]}">${esc(p.n)}</text>`}).join('')}${Array.from({length:24},(_,i)=>`<circle class="lamp" style="animation-delay:${i%2*.5}s" cx="${200+200*Math.sin(i*Math.PI/12)}" cy="${200-200*Math.cos(i*Math.PI/12)}" r="4.2" fill="#fff7d6"/>`).join('')}<circle cx="200" cy="200" r="34" fill="url(#ouro)"/><circle cx="200" cy="200" r="26" fill="url(#gema)"/></g><path d="M180 -16H220L200 34Z" fill="url(#ouro)" stroke="#17101f" stroke-width="3"/></svg></div>`}

// ---------- vistas do tablet ----------
const url=()=>location.origin+location.pathname.replace(/index\.html$/,'')+'#'+S.room;
function qr(){if(!qrs){const q=qrcode(0,'M');q.addData(url());q.make();qrs=q.createSvgTag({cellSize:4,margin:2,scalable:true}).replace(/fill="white"/,'fill="#fff3dc"').replace(/fill="black"/,'fill="#17040d"')}return `<button class="qr" data-a="pessoas" aria-label="Ver o QR code em grande">${qrs}</button>`}
const alvoMN=()=>{const d=new Date();return d.getMonth()===11?+new Date(d.getFullYear()+1,0,1):+new Date(d.getFullYear(),d.getMonth(),d.getDate()+1)};
const anoNovo=()=>new Date().getMonth()!==11; // depois da meia-noite já não há contagem
const falta=()=>{const s=Math.max(0,Math.ceil((alvoMN()-Date.now())/1000)),f=n=>String(n).padStart(2,'0');return `${s/3600|0}:${f((s/60|0)%60)}:${f(s%60)}`};
const gente=()=>S.ps.length?`<div class="gente ${S.ps.length>8?'mt':''}">${S.ps.map(p=>avatar(p)).join('')}</div>`:'<p>Ainda não entrou ninguém.</p>';
const estado=()=>ligado?'':'<p>Sem ligação aos telemóveis. Os jogos só de tablet funcionam na mesma.</p>';

const term=()=>`<div class="term" role="group" aria-label="Temperatura das perguntas"><span class="ch" aria-hidden="true">${chama(1)}${chama(nivel()>1)}${chama(nivel()>2)}</span>${NIVEIS.map((n,i)=>`<button data-a="nivel" data-v="${i}" aria-pressed="${S.nivel===i}">${n}</button>`).join('')}</div>`;
function home(){draw('home',`<main class="home host"><header class="cima"><div class="tit"><h1>Mascarade</h1>${anoNovo()?`<button class="cont" data-a="brinde"><b>Feliz ${new Date().getFullYear()}!</b><span>Tocar para fazer um brinde.</span></button>`:`<button class="cont" data-a="meianoite"><b data-live="mn">${falta()}</b><span>até à meia-noite. Tocar para abrir a contagem.</span></button>`}</div><div class="heroi">${mask(0)}</div><div class="join">${qr()}<p>Aponta a câmara<br>e entra no baile<span class="cod">${S.room}</span></p></div></header>
 <section class="tiles">${Object.entries(JOGOS).map(([id,j])=>`<button class="tile" data-a="jogo" data-v="${id}" style="--c:${j.c}">${j.tel?'<svg class="tel" viewBox="0 0 18 28" role="img" aria-label="Joga-se com o telemóvel"><rect x="1.5" y="1.5" width="15" height="25" rx="3.5" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M7 22h4" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>':''}${mask(j.m)}<h2>${j.n}</h2><p>${j.d}</p></button>`).join('')}</section>
 <footer class="base"><div data-live="term">${term()}</div><div class="pl" data-live="gente">${S.ps.length?gente():''}${estado()}</div><div class="opts"><button class="t" data-a="pessoas">Jogadores</button><button class="t" data-a="som" data-live="som">${S.som?'Tirar som':'Pôr som'}</button><button class="t" data-a="ecra">Ecrã inteiro</button></div></footer></main>`);ceu('festa')}

function moldura(k,corpo,{cor,topo='',baixo='',fx='calmo'}={}){const j=JOGOS[S.G?.t]||{};
 draw(k,`<main class="jogo host" style="--c:${cor||j.c}"><div class="topo"><button class="t" data-a="sair">Sair</button><span>${j.n||''}</span><span class="fim">${topo}</span></div><div class="meio">${corpo}</div><div class="baixo">${baixo}</div></main>`);ceu(fx,fx==='anel'?app.querySelector('.anel'):null)}
const bt=(t,a='avanca',c='',x='')=>`<button class="b ${c}" data-a="${a}" ${x}>${t}</button>`;
const relogio=()=>S.G.fim?`<span class="tempo" id="tempo">${Math.max(0,Math.ceil((S.G.fim-Date.now())/1000))}</span>`:'';
const espera=()=>`<div class="esp" data-live="esp">${S.ps.filter(p=>!p.x&&((p.f||0)<2||S.G.A[p.id])).map(p=>avatar(p,S.G.A[p.id]?'ok':'')).join('')}</div>`;
const barras=c=>{const m=c[0]?.[1]||1;return `<div class="res">${c.slice(0,6).map(([id,n])=>`<div class="lin">${mask(J(id)?.m||0)}<span>${nome(id)}</span><div class="v" style="--w:${n/m*100}%">${n}</div></div>`).join('')}</div>`};

const VISTA={
 nunca:G=>moldura('nunca'+G.i,`<div class="mini">${mask(0)}</div><h2>Eu nunca</h2><p class="frase">${esc(G.q)}.</p><p class="sub">Quem já fez, bebe um gole.</p>`,{baixo:bt('Próxima frase')}),
ring:G=>{const c=G.c,R=c&&REIS[c[0]],rot={J:'J',Q:'Q',K:'K'}[c?.[0]]||c?.[0],k4=c?.[0]==='K'&&G.k===4,n=G.r.filter(Boolean).length,p=S.ps[G.vez],prox=S.ps.length?S.ps[(G.vez+1)%S.ps.length]:null,verm=c&&'♥♦'.includes(c[1]);
  const anel=G.r.map((x,i)=>{const a=i*360/52;return x?`<button class="cv" data-a="carta" data-v="${i}" style="--a:${a}deg" aria-label="Virar carta ${i+1}"></button>`:''}).join('');
  const copo=`<svg class="calice" viewBox="0 0 120 150" aria-hidden="true"><path d="M20 8H100C100 58 84 84 60 88C36 84 20 58 20 8Z" fill="#17040d" stroke="url(#ouro)" stroke-width="4"/>${G.k?`<path d="M${24+(4-G.k)*3} ${76-G.k*15}H${96-(4-G.k)*3}C92 68 78 80 60 82C42 80 28 68 ${24+(4-G.k)*3} ${76-G.k*15}Z" fill="#d3103f"/><path d="M${24+(4-G.k)*3} ${76-G.k*15}H${96-(4-G.k)*3}" stroke="#ff8fb0" stroke-width="3"/>`:''}<path d="M56 88H64V126H56Z" fill="url(#ouro)"/><ellipse cx="60" cy="132" rx="30" ry="8" fill="url(#ouro)"/><circle cx="60" cy="104" r="8" fill="url(#gema)"/></svg>`;
  const extra=!c?'':c[0]==='J'?`<form class="add" data-f="regra"><input id="regra" maxlength="60" placeholder="Escreve a regra para ficar à vista" aria-label="Regra nova" autocomplete="off"><button class="b s">Afixar</button></form>`:c[0]===8+''&&S.ps.length>2?`<div class="nomes">${S.ps.filter(x=>x!==p).map(x=>`<button data-a="par" data-v="${x.id}">${esc(x.n)}</button>`).join('')}</div>`:'';
  const vig=[G.dama?`Dama das perguntas: ${esc(G.dama)}`:'',...G.par.map(x=>'Par: '+x.map(esc).join(' e ')),...G.regras.map(x=>'Regra: '+esc(x))].filter(Boolean);
  moldura('ring'+n+(c||''),`<div class="reis"><div class="anel">${anel}${copo}</div><div class="lado">${c?`<div class="virada">${`<div class="carta ${verm?'v':''}"><span>${rot}<i>${c[1]}</i></span><b>${c[1]}</b><span>${rot}<i>${c[1]}</i></span></div>`}<div>${p?`<p class="sub">${esc(p.n)}</p>`:''}<h2>${k4?'O quarto rei':R[0]}</h2></div></div><p class="sub">${k4?'O copo do centro é teu. Até ao fim, ou até onde o bom senso deixar.':R[1]}</p>`:`<h2>Toca numa carta</h2><p class="sub">${prox?`Começa ${esc(prox.n)}. `:''}Qualquer uma serve. O destino já está escolhido.</p>`}<div data-live="extra">${G.feito===n?'':extra}</div><div class="vig" data-live="vig">${vig.map(x=>`<p>${x}</p>`).join('')}</div>${c&&n&&prox?`<p class="sub prox">A seguir: ${esc(prox.n)}</p>`:''}</div></div>`,{topo:`<span>Reis ${G.k} de 4</span><span>${plural(n,'carta','cartas')}</span>`,baixo:n?'':bt('Montar outro círculo'),fx:'anel'})},
 sem:G=>S.ps.length<2?semNomes():moldura('sem'+G.i,`<div class="mini">${mask(5)}</div>${G.tipo==='vir'?'<p class="sub">Fica ativo durante algumas rondas</p>':G.tipo==='fim'?'<p class="sub">Acabou</p>':''}<p class="frase">${esc(G.q)}</p>${G.vir.length&&G.tipo!=='vir'?`<div class="vig">${G.vir.map(v=>`<p>Ainda ativo: ${esc(v.t)}</p>`).join('')}</div>`:''}`,{baixo:bt('Próximo desafio')}),
 cav:G=>{const F=G.ph==='fim';moldura('cav'+G.ph,`<div class="pista ${F?'f':''}" data-live="pista">${NAIPES.map((x,i)=>`<div class="via ${F&&G.ganha===i?'g':''}"><b class="${i%2?'v':''}">${x}</b><div class="rec">${G.cerca.map(()=>'<i></i>').join('')}<div class="cor" style="--p:${G.pos[i]/6}">${mask(MC[i])}</div></div></div>`).join('')}<div class="cerca"><b></b><div>${G.cerca.map(c=>`<span class="${c===null?'':(c%2?'v ':'')+'on'}">${c===null?'':NAIPES[c]}</span>`).join('')}</div></div></div>${F?`<h2>Ganhou ${['espadas','copas','paus','ouros'][G.ganha]}!</h2><p class="bebe">Quem apostou em ${['espadas','copas','paus','ouros'][G.ganha]} distribui os goles que apostou. Os outros bebem os seus.</p>`:`<p class="sub" data-live="txt">${G.ph==='on'?(G.car===null?'Partida!':`Saiu ${['espadas','copas','paus','ouros'][G.car]}`):'Façam as apostas em voz alta: um naipe e um número de goles. Quando todos passam uma casa, vira-se uma carta e esse naipe recua.'}</p>`}`,{baixo:G.ph==='on'?'':F?bt('Outra corrida'):bt('Partida','parte')})},
  bomba:G=>{const b=(on,x='')=>`<svg class="bomba ${on}" viewBox="0 0 200 220" aria-hidden="true"><path d="M128 52C140 20 160 22 172 34" fill="none" stroke="url(#ouro)" stroke-width="7" stroke-linecap="round"/>${on?'<path d="M172 6l6 18 18-4-12 14 12 14-18-4-6 18-6-18-18 4 12-14-12-14 18 4Z" fill="#ffd95c"/>':''}<path d="M112 40l38 16-12 28-38-16Z" fill="url(#ouro)"/><circle cx="96" cy="130" r="80" fill="#1b0c1c"/><circle cx="96" cy="130" r="80" fill="url(#luz)"/><svg x="26" y="84" width="140" height="100" viewBox="-22 -50 244 200">${mask(20).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</svg></svg>`;
  if(G.ph==='bum')return moldura('bum',`<h2 style="font-size:clamp(110px,24vw,280px)">Bum!</h2><p class="bebe">Quem tem o tablet na mão bebe dois goles.</p>`,{cor:'#d3103f',baixo:bt('Outra bomba'),fx:'gala'});
  moldura('bomba'+G.ph+G.q,`<p class="frase">${esc(G.q)}</p>${b(G.ph==='on'?'on':'')}<p class="sub">${G.ph==='on'?'Diz um exemplo e passa o tablet!':'Segura no tablet e acende o pavio quando estiverem prontos.'}</p>`,{baixo:G.ph==='on'?'':bt('Acender o pavio','acende')+bt('Trocar tema','avanca','o')})},
 roda:G=>{
  if(G.ph==='vit'){const p=J(G.vit);return moldura('vit'+G.vit+(G.q||''),G.q?`<div class="quem">${mask(p?.m||0)}${nome(G.vit)}</div><p class="frase">${esc(G.q)}</p><p class="sub">Se recusares, bebes três goles.</p>`:`${mask(p?.m||0).replace('class="mask','style="max-width:320px" class="mask')}<h2>${nome(G.vit)}</h2><p class="sub">Escolhe o teu destino.</p>`,{baixo:G.q?bt('Girar outra vez'):bt('Verdade','vc','','data-v="verdade"')+bt('Consequência','vc','','data-v="consequencia"')})}
  if(S.ps.length<2)return semNomes();moldura('roda'+S.ps.map(p=>p.id+p.n).join(),svgRoda(),{baixo:bt('Girar','gira')+bt('Juntar nomes','pessoas','o')})},
 quiz:G=>{
  if(G.ph==='fim'){const r=G.rank,l=[r[1],r[0],r[2]],h=[120,180,80];return moldura('qfim',`<h2>Vitória de ${nome(r[0]?.[0])}</h2><div class="podio">${l.map((x,i)=>x?`<div>${mask(J(x[0])?.m||0)}${nome(x[0])}<div class="d" style="--h:${h[i]}px">${x[1]}</div></div>`:'').join('')}</div><p class="bebe">${nome(r[0]?.[0])} distribui cinco goles.${r.length>3?` ${nome(r.at(-1)[0])}, em último, bebe dois.`:''}</p>`,{baixo:bt('Jogar outra vez'),fx:'gala'})}
  const R=G.ph==='r',err=R?S.ps.filter(p=>!p.x&&G.A[p.id]&&G.A[p.id].val!==G.ok).map(p=>esc(p.n)):[];
  moldura('quiz'+G.rid,`<p class="frase" style="font-size:clamp(28px,4.2vw,54px);max-width:28ch">${esc(G.q)}</p>${R?'':'<div class="barra"><i id="barra"></i></div>'}<div class="qs">${G.o.map((o,i)=>`<div class="op ${R&&i!==G.ok?'no':''}" style="--c:${FORMA[i][0]};--k:${FORMA[i][1]}">${forma(i)}<span>${esc(o)}</span>${R?`<span class="cnt">${Object.values(G.A).filter(a=>a.val===i).length}</span>`:''}</div>`).join('')}</div>${R?`<p class="bebe">${err.length?`${lista(err)}: um gole.`:Object.keys(G.A).length?'Todos acertaram! Brindem uns aos outros.':'Ninguém respondeu.'}</p>`:espera()}`,{topo:`<span>Pergunta ${G.i} de 10</span>${relogio()}`,baixo:R?bt(G.i>=10?'Ver o pódio':'Próxima pergunta'):bt('Fechar respostas','avanca','o s')})},
 prov:G=>{const R=G.ph==='r';moldura('prov'+G.rid,`<p class="sub">Quem é mais provável de</p><p class="frase">${esc(G.q)}?</p>${R?(G.c.length?barras(G.c)+`<p class="bebe">${lista(G.top.map(nome))}: ${G.top.length>1?'um gole cada um':'dois goles'}.</p>`:'<p class="sub">Ninguém votou nesta.</p>'):espera()}`,{topo:relogio(),baixo:R?bt('Próxima frase'):bt('Fechar votação','avanca','o s')})},
 baile:G=>{
  if(G.ph==='w')return moldura('bw'+G.rid,`<p class="frase">${esc(G.q)}</p><p class="sub">Responde no telemóvel. Ninguém sabe quem escreve o quê.</p>${espera()}`,{topo:relogio(),baixo:bt('Fechar respostas','avanca','o s')});
  if(G.ph==='v')return moldura('bv'+G.rid,`<p class="sub">${esc(G.q)}</p><p class="resp">${esc(G.cur[1])}</p><h2 style="font-size:clamp(34px,4.6vw,62px)">Quem escreveu isto?</h2>${espera()}`,{topo:`<span>Resposta ${G.j} de ${G.n}</span>${relogio()}`,baixo:bt('Tirar a máscara','avanca','o s')});
  const [id,a]=G.cur;moldura('br'+G.rid,`<p class="resp" style="font-size:clamp(24px,3vw,40px)">${esc(a)}</p><div class="quem">${mask(J(id)?.m||0)}${nome(id)}</div><p class="bebe">${G.certos.length?`Acertou: ${lista(G.certos.map(nome))}.${G.falhas.length?` Um gole para ${lista(G.falhas.map(nome))}.`:''}`:`Ninguém descobriu. ${nome(id)} distribui três goles.`}</p>`,{baixo:bt(G.fila?.length?'Próxima resposta':'Nova pergunta')})},
 imp:G=>{
  if(G.ph==='ver')return moldura('iv'+G.rid,`${mask(1).replace('class="mask','style="max-width:260px" class="mask')}<p class="frase">Vejam a palavra secreta no telemóvel</p><p class="sub">${G.imps.length>1?'Há dois impostores e nenhum sabe do outro.':'Há um impostor entre vocês.'}</p>${espera()}`,{baixo:bt('Todos já viram','avanca','o s')});
  if(G.ph==='fala')return moldura('if'+G.rid,`<p class="sub">Duas voltas. Uma palavra relacionada por pessoa.</p><p class="frase">Começa ${nome(G.ordem[0])}</p><p class="sub">Depois segue pela esquerda. Quem hesitar é suspeito.</p>${mask(J(G.ordem[0])?.m||0).replace('class="mask','style="max-width:320px" class="mask')}`,{baixo:bt(G.imps.length>1?'Votar nos impostores':'Votar no impostor')});
  if(G.ph==='v')return moldura('ix'+G.rid,`<h2>${G.imps.length>1?'Quem são os impostores?':'Quem é o impostor?'}</h2><p class="sub">${G.imps.length>1?'Cada um escolhe dois nomes no telemóvel. Podem conspirar em voz alta.':'Vota no telemóvel.'}</p>${espera()}`,{topo:relogio(),baixo:bt('Fechar votação','avanca','o s')});
  moldura('ir'+G.rid,`<div class="esp">${G.imps.map(id=>`<div class="ok" style="width:clamp(130px,20vw,220px);font:400 30px/1.1 Limelight">${mask(J(id)?.m||0)}${nome(id)}</div>`).join('')}</div><h2 style="font-size:clamp(38px,5.4vw,72px)">${G.imps.length<2?(G.ap.length?'Impostor apanhado!':'O impostor escapou!'):['Escaparam os dois!','Apanharam um!','Apanharam os dois!'][G.ap.length]}</h2><p class="sub">A palavra era <b>${esc(G.pal)}</b>. ${G.c.length?`Mais votados: ${lista(G.c.slice(0,3).map(([id,n])=>`${nome(id)} (${n})`))}.`:''}</p><p class="bebe">${G.ap.length?`${lista(G.ap.map(nome))}: três goles${G.ap.length>1?' cada um':''}.${G.ap.length<G.imps.length?` ${nome(G.imps.find(x=>!G.ap.includes(x)))} escapou e distribui dois.`:''}`:'Bebem um gole todos os que não eram impostores.'}</p>`,{baixo:bt('Nova palavra')})},
 mn:()=>meianoite()
};
const semNomes=()=>moldura('nomes'+S.G.t,`<h2>Quem joga?</h2><p class="sub">Este jogo usa os vossos nomes. Entrem pelo QR code ou escrevam-nos à mão.</p>${qr()}`,{baixo:bt('Escrever nomes','pessoas')});
function intro(G){const j=JOGOS[G.t],n=tels().length,falta=j.tel?Math.max(0,j.tel-n):j.nomes?Math.max(0,j.nomes-S.ps.length):0,sala=j.tel||j.nomes;
 moldura('intro'+G.t,`<div class="intro ${sala?'':'so'}"><div class="ap">${mask(j.m)}<h2>${j.n}</h2><ol>${j.r.map(x=>`<li>${x}</li>`).join('')}</ol><div data-live="ini">${bt(falta?`Faltam ${plural(falta,'jogador','jogadores')}`:'Começar','avanca','',falta?'disabled':'')}</div></div>
 ${sala?`<div class="sala"><div class="duo">${qr()}<div><p>Aponta a câmara do telemóvel. Código:</p><p class="cod">${S.room}</p></div></div><div data-live="gente">${gente()}${estado()}</div>${j.nomes?'<button class="t" data-a="pessoas">Escrever nomes à mão</button>':''}<button class="t" data-a="bots" data-live="bots">${bots?'Tirar jogadores de teste':'Experimentar com jogadores de teste'}</button></div>`:''}</div>`,{fx:'festa'})}

// meia-noite
let MN=null;
function meianoite(){const G=S.G,r=G.alvo-Date.now();if(G.ph==='bad')return moldura('bad'+G.i,G.i<12?`<h2 class="rel">${G.i+1}</h2><p class="frase">${DESEJOS[G.i]}</p><p class="sub">Uma passa, um desejo.</p>`:`<h2 style="font-size:clamp(70px,16vw,220px)">Feliz ${new Date(alvoMN()).getMonth()===0&&new Date().getMonth()===11?new Date().getFullYear()+1:new Date().getFullYear()}!</h2><p class="frase">Copos ao alto e abraços a toda a gente.</p>`,{cor:G.i<12?['#8f0f35','#173a9c','#075e52','#8a5207'][G.i%4]:'#7c1230',fx:'gala',baixo:G.i<12?'':bt('Continuar a festa','sair')});
 const s=Math.max(0,Math.ceil(r/1000)),f=n=>String(n).padStart(2,'0'),t=s<=60?s:s>=3600?`${s/3600|0}:${f((s/60|0)%60)}:${f(s%60)}`:`${s/60|0}:${f(s%60)}`;
 moldura('mn'+(s<=10?'f':''),s<=10?`<h2 class="rel" data-live="rel" style="font-size:min(70vh,60vw)">${t}</h2>`:`<h2>A meia-noite</h2><p class="rel" data-live="rel">${t}</p><p class="sub">Doze passas na mão e copo cheio. À meia-noite o tablet dá as doze badaladas, uma por desejo.</p>`,{cor:'#3a0d2c',fx:'festa',baixo:s>10?bt('Ensaiar a contagem','ensaio','o s'):''})}
function ticMN(){const G=S.G;if(G?.t!=='mn'||G.ph==='bad')return;const s=Math.ceil((G.alvo-Date.now())/1000);if(s!==MN){MN=s;if(s<=10&&s>0)nota(s<4?880:660,0,.18,.3);if(s<=0){G.ph='bad';G.i=0;SOM.sino();clearInterval(ticMN.t);ticMN.t=setInterval(()=>{if(S.G!==G)return clearInterval(ticMN.t);G.i++;if(G.i<12)SOM.sino();else{clearInterval(ticMN.t);SOM.certo();confetis(160)}render()},3000)}render()}}

function render(){if(!S)return;const G=S.G;if(!G)return home();if(G.ph==='intro')return intro(G);VISTA[G.t](G)}

function pessoas(){over.innerHTML=`<div class="cx"><h2>Jogadores</h2><div class="duo"><div>${qr()}</div><div style="display:grid;gap:14px;align-content:start"><p>Entram com a câmara ou em <b>${esc(url().replace(/^https?:\/\//,'').replace(/#.*/,''))}</b> com o código <b>${S.room}</b>.</p><form class="add" data-f="nome"><input id="novo" maxlength="14" placeholder="Nome, sem telemóvel" autocomplete="off" aria-label="Nome de quem joga sem telemóvel"><button class="b s">Juntar</button></form><div id="quem"></div></div></div><div class="baixo"><button class="b" data-a="fecha">Pronto</button><button class="t" data-a="bots">${bots?'Tirar jogadores de teste':'Jogadores de teste'}</button><button class="t" data-a="nova">Começar sala nova</button></div></div>`;quemLista()}
function quemLista(){const q=$('#quem');if(q)q.innerHTML=S.ps.length?`<p style="margin-bottom:8px">Toca numa máscara para tirar essa pessoa.</p><div class="gente">${S.ps.map(p=>`<button data-a="tira" data-v="${p.id}" aria-label="Tirar ${esc(p.n)}">${mask(p.m)}<span>${esc(p.n)}</span></button>`).join('')}</div>`:'<p>Ainda não entrou ninguém.</p>'}

function ligaBots(){const N=['Colombina','Pierrot','Fantasma','Rialto','Doge','Volpina'],b=N.map((n,i)=>({id:'bot'+i+uid().slice(0,3),n,m:[0,4,10,14,17,18][i],s:0}));let ult='';
 bots=o=>{if(o.g.rid===ult||!o.g.rid)return;ult=o.g.rid;const g=o.g;if(!['q','v','w','ver'].includes(g.ph))return;
  b.forEach(p=>{const d=1200+Math.random()*5500;setTimeout(()=>{if(!bots)return;const out=S.ps.filter(x=>x.id!==p.id);let val=g.t==='quiz'?Math.random()*4|0:g.ph==='ver'?1:g.ph==='w'?shuf(['Dançar sozinho na cozinha','Prefiro não responder sem advogado','O karaoke de sábado','Um pastel de nata às três da manhã','Foi o gato','Digo sempre que vou a caminho'])[0]:out[Math.random()*out.length|0]?.id;recebe({...p,s:++p.s,rid:g.rid,val,ms:d})},d)})};
 b.forEach(p=>recebe({...p,s:++p.s}));bots.ids=b.map(p=>p.id)}
function tiraBots(){const ids=bots.ids;bots=null;S.ps=S.ps.filter(p=>!ids.includes(p.id));ui()}

const ACT={
 jogo(v){S.G={t:v,ph:'intro'};ui()},avanca,acende,gira,carta,parte,
 nivel(v){S.nivel=+v;S.G||SOM.fogo();ui()},par(v){const G=S.G,p=S.ps[G.vez];G.par.push([p?.n||'?',J(v)?.n||'?']);G.feito=G.r.filter(Boolean).length;ui()},
 abre(){$('#pano')?.classList.add('vai');SOM.certo();ceu('festa');for(let i=0;i<6;i++)setTimeout(()=>rebenta(),500+i*330);setTimeout(()=>$('#pano')?.remove(),2600)},
 vc(v){S.G.q=tira(v);ui()},
 sair(v,el){if(S.G?.t==='quiz'&&S.G.ph!=='intro'&&S.G.ph!=='fim'&&!el.dataset.ok){el.dataset.ok=1;el.textContent='Sair mesmo?';setTimeout(()=>{el.textContent='Sair';delete el.dataset.ok},3000);return}clearTimeout(pav);clearTimeout(G_t);S.G=null;ui()},
 som(){S.som=S.som?0:1;som=!!S.som;ui()},
 ecra(){const d=document,e=d.documentElement;d.fullscreenElement||d.webkitFullscreenElement?(d.exitFullscreen||d.webkitExitFullscreen).call(d):(e.requestFullscreen||e.webkitRequestFullscreen)?.call(e)?.catch?.(()=>{})},
 pessoas,fecha(){over.innerHTML='';ui()},'fecha-agua'(){over.innerHTML='';avanca()},
 tira(v){if(!J(v).x)S.out.push(v);S.ps=S.ps.filter(p=>p.id!==v);quemLista();ui()},
 bots(){bots?tiraBots():ligaBots();if(over.innerHTML)pessoas()},
 nova(v,el){if(!el.dataset.ok){el.dataset.ok=1;el.textContent='Tira toda a gente. Confirmar?';return}net?.close(true);bots=null;const {nivel:nv,som:s,used}=S;S={...vazio(),nivel:nv,som:s,used};qrs='';seen={};chave='';over.innerHTML='';liga();ui();pessoas()},
 brinde(){S.G={t:'mn',ph:'bad',i:12,alvo:Date.now()};SOM.certo();ui();confetis(160)},
 meianoite(){MN=null;over.innerHTML='';S.G={t:'mn',ph:'c',alvo:alvoMN()};S.avisou=S.G.alvo;ui()},ensaio(){S.G.alvo=Date.now()+13e3;render()}
};
function liga(){ligado=0;net=new Net(S.room,'host','',recebe,n=>{const a=!!ligado;ligado=n;if(a!==!!n&&(!S.G||S.G.ph==='intro'))render()});pub()}
function tablet(){
 S=store('mascarade.tablet3');if(!S||!SALA.test(S.room)||!Array.isArray(S.ps))S=vazio();if(Date.now()-(S.v||0)>5*36e5)S={...vazio(),nivel:S.nivel,som:S.som,used:S.used}; // festa antiga: sala nova
 som=!!S.som;if(S.ps.some(p=>/^bot/.test(p.id))){S.G=null;S.ps=S.ps.filter(p=>!/^bot/.test(p.id))}
 if(S.G?.A&&Object.keys(S.G.A).some(id=>!J(id)))S.G=null;
 if(S.G&&(S.G.t==='mn'||S.G.t==='bomba'||S.G.t==='cav'||S.G.gir))S.G=null;if(Date.now()-S.agua>36e5*3)S.agua=Date.now();
 if(!S.G)document.body.insertAdjacentHTML('beforeend',`<div id="pano"><i></i><i></i><div>${mask(0)}<p class="nome">Mascarade</p>${anoNovo()?`<p class="ano">Feliz ${new Date().getFullYear()}!</p>`:''}<button class="b" data-a="abre">Abrir o baile</button></div></div>`);
 liga();render();acordado();
 setInterval(()=>{const G=S.G;
  if(!G){const e=app.querySelector('[data-live=mn]');if(e&&e.textContent!==falta())e.textContent=falta()}
  if(G?.fim){const r=G.fim-Date.now(),s=Math.max(0,Math.ceil(r/1000)),e=$('#tempo'),b=$('#barra');if(e&&e.textContent!=s){e.textContent=s;if(s<=5&&s>0)SOM.tic()}if(b)b.style.width=Math.max(0,r/G.seg/10)+'%';if(r<=0&&!G.fechado)PASSO[G.t]()}
  ticMN();
  const a=alvoMN(),m=a-Date.now();if(!anoNovo()&&!$('#pano')&&m<3*6e4&&m>15e3&&S.avisou!==a&&G?.t!=='mn'&&G?.ph!=='on'){S.avisou=a;save();SOM.sino();over.innerHTML=`<div class="cx"><h2>Quase meia-noite!</h2><p class="sub">Vão buscar as passas e o espumante. O jogo pode esperar.</p><div class="baixo"><button class="b" data-a="meianoite">Abrir a contagem</button><button class="t" data-a="fecha">Agora não</button></div></div>`}
 },200)}

/* =====================================================  TELEMÓVEL  ===================================================== */
let me,st=null,mm=null,seg=false,t0=0;
const jaL=()=>st?.ps.some(p=>p[0]===me.id), P=id=>st?.ps.find(p=>p[0]===id);
const guarda=()=>store('mascarade.tel',me);
function envia(){me.s=Math.max((me.s||0)+1,Date.now());guarda();net.send({id:me.id,n:me.n,m:me.m,s:me.s,...(me.rid?{rid:me.rid,val:me.val,ms:me.ms}:{})})}
function responde(val){const g=st.g;if(me.rid!==g.rid||g.t!=='quiz'){if(me.rid!==g.rid)me.ms=Date.now()-t0;me.rid=g.rid;me.val=val;navigator.vibrate?.(30);envia();tel()}}
function chega(o){if(st&&o.v<=st.v)return;if(o.ver>VER){try{if(sessionStorage.ver!=o.ver){sessionStorage.ver=o.ver;location.reload();return}}catch{}}const ant=st?.g.rid;st=o;if(o.g.rid!==ant){ceu(o.g.ph==='r'||o.g.ph==='fim'||!o.g.t?'festa':'calmo');t0=Date.now();seg=false;if(me.on&&['q','v','w','ver'].includes(o.g.ph)&&ant!==undefined)navigator.vibrate?.(60)}
 if(me.on&&o.out.includes(me.id)){me={id:uid(),n:me.n,m:me.m,on:false,room:me.room};guarda();chave='';mm='out'}tel()}
const casca=(k,c,cor='#5a0f2c')=>draw(k,`<main class="tl" style="--c:${cor}"><div class="eu">${mask(me.m)}<span>${esc(me.n)}</span><span data-live="lig">${ligado?'':'A ligar…'}</span></div>${c}</main>`);
const centro=(h,s,m)=>`<div class="c">${m===undefined?'':mask(m)}<h2>${h}</h2><p class="sub">${s}</p></div>`;
const votos=(ids,sel)=>`<div class="vt" data-live="vt">${ids.map(P).filter(Boolean).map(p=>`<button data-a="r" data-v="${p[0]}" aria-pressed="${sel===p[0]}">${mask(p[2])}<span>${esc(p[1])}</span></button>`).join('')}</div>`;
function entrada(){const usados=new Set((st?.ps||[]).filter(p=>p[0]!==me.id).map(p=>p[2]));if(me.m==null||usados.has(me.m)&&!me.esc){const l=[...Array(nMasks).keys()].filter(i=>!usados.has(i));me.m=l[Math.random()*l.length|0]??0}
 const v=$('#nome')?.value??me.n??'';
 draw('entrada'+(mm||''),`<main class="tl ent"><h1>Mascarade</h1><div class="esc" data-live="esc">${mask(me.m)}</div>${mm==='out'?'<p>O tablet tirou-te da sala. Podes voltar a entrar.</p>':''}<form data-f="entra" style="display:grid;gap:14px"><label for="nome">Como te chamas?</label><input id="nome" maxlength="14" autocomplete="given-name" value="${esc(v)}" placeholder="O teu nome" required><p>Escolhe a tua máscara</p><div class="gm" data-live="gm">${[...Array(nMasks).keys()].map(i=>`<button type="button" data-a="masc" data-v="${i}" aria-label="${maskName(i)}" aria-pressed="${me.m===i}" ${usados.has(i)?'disabled':''}>${mask(i)}</button>`).join('')}</div><button class="b">Entrar no baile</button></form></main>`);ceu('festa')}
function tel(){
 if(!me.on)return entrada();
 if(!st)return casca('lig',centro('A ligar ao tablet',ligado?'Confirma que o tablet tem a app aberta na sala '+me.room+'.':'Se demorar, troca entre Wi-Fi e dados móveis.',me.m));
 if(!jaL())return casca('entrando',centro('A entrar…','Só mais um instante.',me.m));
 const g=st.g,meu=me.rid===g.rid?me.val:undefined,res=g.done?.includes(me.id),env=res?'Recebido':'A enviar',todos=st.ps.filter(p=>!p[3]&&p[0]!==me.id).map(p=>p[0]),j=JOGOS[g.t];
 const espreita=()=>casca('espreita'+g.t+g.ph,centro(j?.tel?j.n:'Olha para o tablet',j?.tel?'Está quase a começar. Olha para o tablet.':'Quando for preciso o telemóvel, ele acorda sozinho.',me.m),j?.tel?j.c:undefined);
 if(!j?.tel||g.ph==='intro')return espreita();
 if(g.t==='quiz'){
  if(g.ph==='q')return meu!==undefined?casca('qe'+g.rid,`<div class="c"><div style="width:110px;color:${FORMA[meu][0]==='#2b62e6'?'#9fc0ff':FORMA[meu][0]}">${forma(meu)}</div><h2>${esc(g.o[meu])}</h2><p class="sub" data-live="env">${env}</p></div>`,'#173a9c'):casca('q'+g.rid,`<p class="per">${esc(g.q)}</p><div class="qs">${g.o.map((o,i)=>`<button class="op" data-a="rq" data-v="${i}" style="--c:${FORMA[i][0]};--k:${FORMA[i][1]}">${forma(i)}<span>${esc(o)}</span></button>`).join('')}</div>`,'#173a9c');
  const r=g.res?.[me.id];if(g.ph==='r')return r?casca('qr'+g.rid,centro(r[0]?'Certo!':r[2]?'Errado':'Sem resposta',`${r[0]?`Mais ${r[1]} pontos.`:r[2]?'Um gole para ti.':'Desta vez passou.'} ${r[3]?`Estás em ${r[4]}.º com ${r[3]} pontos.`:'Ainda sem pontos.'}`,me.m),r[0]?'#075e52':'#8f0f35'):espreita();
  if(g.ph==='fim'){const i=g.rank.indexOf(me.id);return casca('qf'+g.rid,centro(i===0?'Ganhaste!':i<0?'Fim do quiz':`${i+1}.º lugar`,i===0?'Distribui cinco goles por quem quiseres.':'Olha para o pódio no tablet.',me.m),i===0?'#8a5207':'#173a9c')}}
 if(g.t==='prov'){if(g.ph==='v')return casca('pv'+g.rid,`<p class="per">Quem é mais provável de ${esc(g.q)}?</p>${votos(st.ps.map(p=>p[0]),meu)}<p data-live="env">${meu?env+'. Podes mudar até fechar.':'Toca num nome. O voto é secreto.'}</p>`,j.c);
  const n=g.votos?.[me.id]||0;return casca('pr'+g.rid,centro(n?plural(n,'voto','votos'):'Zero votos',g.top?.includes(me.id)?(g.top.length>1?'Empate no topo. Um gole para ti.':'O povo falou. Dois goles.'):'Desta safaste-te.',me.m),g.top?.includes(me.id)?'#c1123f':j.c)}
 if(g.t==='baile'){
  if(g.ph==='w')return meu!==undefined?casca('bwe'+g.rid,`<div class="c">${mask(me.m)}<h2>${meu?'Segredo guardado':'Passaste esta'}</h2><p class="sub">${meu?'“'+esc(meu)+'”':'Mas votas na mesma.'}</p><p data-live="env">${env}</p><button class="t" data-a="edita">Mudar resposta</button></div>`,j.c):casca('bw'+g.rid,`<p class="per">${esc(g.q)}</p><form data-f="resp" style="display:grid;gap:12px"><textarea id="resp" rows="4" maxlength="90" placeholder="Escreve sem te denunciares" aria-label="A tua resposta"></textarea><button class="b">Enviar em segredo</button></form><button class="t" data-a="passo">Passar esta</button>`,j.c);
  if(g.ph==='v')return g.autor===me.id?casca('bva'+g.rid,`<p class="per">“${esc(g.a)}”</p><p>Esta é tua. Faz cara de inocente e vota em alguém para disfarçar.</p>${votos(todos,meu)}`,j.c):casca('bv'+g.rid,`<p class="per">“${esc(g.a)}”</p><p data-live="env">${meu?env+'. Podes mudar até fechar.':'Quem escreveu isto?'}</p>${votos(todos,meu)}`,j.c);
  if(g.ph==='r'){const a=g.autor===me.id,c=g.certos.includes(me.id),f=g.falhas.includes(me.id);return casca('br'+g.rid,centro(a?(g.certos.length?'Apanharam-te':'Ninguém descobriu!'):c?'Bom faro!':f?'Falhaste':'Não votaste',a?(g.certos.length?'A máscara caiu.':'Distribui três goles.'):c?'Estás safo.':f?'Um gole para ti.':'Vota na próxima.',a||!P(g.autor)?me.m:P(g.autor)[2]),j.c)}}
 if(g.t==='imp'){
  const dentro=g.papel?me.id in g.papel:g.quem?.includes(me.id);if(!dentro)return casca('ifora'+g.rid,centro('Entras na próxima','Esta ronda já começou. Observa e desconfia.',me.m),j.c);
  if(g.papel){const w=g.papel[me.id];return casca('is'+g.rid,`<div class="c"><p class="per">${g.ph==='ver'?'A tua carta secreta':'Uma palavra relacionada por pessoa'}</p><button class="segr" data-seg>${seg?(w?`<span>A palavra é</span><b>${esc(w)}</b>`:`<b>Impostor!</b><span>Não sabes a palavra. Ouve os outros e disfarça.</span>`):'<b>Segura aqui</b><span>Mantém o dedo para espreitar</span>'}</button>${g.ph==='ver'?`<div data-live="env" style="width:100%">${meu?`<p>${res?'Pronto. À espera dos outros.':'A enviar…'}</p>`:'<button class="b" data-a="visto">Já vi</button>'}</div>`:'<p>Podes voltar a espreitar.</p>'}</div>`,j.c)}
  if(g.ph==='v'){const n=g.n||1,sel=me.selR===g.rid?me.sel:[];return casca('iv'+g.rid,`<p class="per">${n>1?'Escolhe os dois impostores':'Quem é o impostor?'}</p><div class="vt" data-live="vt">${g.quem.filter(i=>i!==me.id).map(P).filter(Boolean).map(p=>`<button data-a="ri" data-v="${p[0]}" aria-pressed="${sel.includes(p[0])}">${mask(p[2])}<span>${esc(p[1])}</span></button>`).join('')}</div><p data-live="env">${sel.length<n?(sel.length?'Falta mais um nome.':n>1?'Toca em dois nomes.':'Toca num nome.'):env+'. Podes mudar até fechar.'}</p>`,j.c)}
  if(g.ph==='r'){const i=g.imps.includes(me.id),ap=g.ap||[],eu=ap.includes(me.id),[h,t]=i?(eu?['Foste apanhado','Três goles para ti.']:['Escapaste!',ap.length?'Distribui dois goles.':'Saboreia o momento.']):!ap.length?['Enganaram-vos','Um gole para ti.']:ap.length<g.imps.length?['Apanharam um','O outro escapou. Cuidado com ele.']:['Bom faro!','Não escapou ninguém.'];return casca('ir'+g.rid,centro(h,t,me.m),i?'#c1123f':j.c)}}
 espreita()}
Object.assign(ACT,{masc(v){me.m=+v;me.esc=1;entrada()},r:v=>responde(v),rq:v=>responde(+v),ri(v){const g=st.g,n=g.n||1;if(me.selR!==g.rid){me.selR=g.rid;me.sel=[]}me.sel=me.sel.includes(v)?me.sel.filter(x=>x!==v):[...me.sel,v].slice(-n);if(me.sel.length===n)responde([...me.sel]);else tel()},passo:()=>responde(''),visto:()=>responde(1),edita(){me.rid='';chave='';tel()},
 souTablet(){tablet()}});
function telemovel(room){
 me=store('mascarade.tel');if(!me||me.room!==room)me={id:uid(),n:me?.n||'',m:null,on:false,room};
 net=new Net(room,'tel',me.id,chega,n=>{ligado=n;const e=app.querySelector('[data-live=lig]');if(e)e.textContent=n?'':'A ligar…';if(!st&&me.on)chave='',tel()});
 tel();setInterval(()=>{if(!me.on||!st)return;const g=st.g;if(!jaL()||(me.rid&&me.rid===g.rid&&!g.done?.includes(me.id)&&['q','v','w','ver'].includes(g.ph)))envia()},3500)}
const mostraSeg=on=>{if(on===seg)return;seg=on;const e=$('[data-seg]');if(!e)return;const g=st.g,w=g.papel?.[me.id];e.innerHTML=on?(w?`<span>A palavra é</span><b>${esc(w)}</b>`:`<b>Impostor!</b><span>Não sabes a palavra. Ouve os outros e disfarça.</span>`):'<b>Segura aqui</b><span>Mantém o dedo para espreitar</span>'};
addEventListener('pointerdown',e=>{audio();if(e.target.closest('[data-seg]'))mostraSeg(true)});
for(const x of['pointerup','pointercancel','blur'])addEventListener(x,()=>mostraSeg(false));
addEventListener('contextmenu',e=>e.target.closest('[data-seg]')&&e.preventDefault());
addEventListener('keydown',e=>e.target.closest?.('[data-seg]')&&(e.key===' '||e.key==='Enter')&&mostraSeg(true));addEventListener('keyup',()=>mostraSeg(false));

/* =====================================================  ARRANQUE  ===================================================== */
addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const f=ACT[b.dataset.a];if(!f)return;if(S)SOM.toque();acordado();b.dataset.a==='avanca'?f():f(b.dataset.v,b)});
addEventListener('submit',e=>{e.preventDefault();const f=e.target.dataset.f;
 if(f==='nome'){const i=$('#novo'),n=i.value.trim();if(n){const u=new Set(S.ps.map(p=>p.m)),l=[...Array(nMasks).keys()].filter(i=>!u.has(i));S.ps.push({id:'x'+uid(),n:n.slice(0,14),m:l[Math.random()*l.length|0]??0,x:1});i.value='';i.focus();quemLista();ui()}}
 if(f==='regra'){const v=$('#regra').value.trim();if(v){S.G.regras.push(v.slice(0,60));S.G.feito=S.G.r.filter(Boolean).length;ui()}}
 if(f==='entra'){const n=$('#nome').value.trim();if(!n)return $('#nome').focus();me.n=n;me.on=true;mm=null;envia();acordado();tel()}
 if(f==='resp'){const v=$('#resp').value.trim();if(v)responde(v);else $('#resp').focus()}
 if(f==='cod'){const c=$('#cod').value.trim().toUpperCase();if(SALA.test(c)){location.hash=c}else $('#erro').textContent='O código tem cinco letras ou números. Está no tablet, por baixo do QR code.'}});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){acordado();net?.wake()}});addEventListener('online',()=>net?.wake());
addEventListener('hashchange',()=>location.reload());
const h=location.hash.slice(1).toUpperCase();
if(SALA.test(h))telemovel(h);
else if(store('mascarade.tablet3')||Math.min(innerWidth,innerHeight)>=600)tablet();
else draw('porta',`<main class="tl"><h1>Mascarade</h1><div class="c">${mask(0)}<form data-f="cod" style="display:grid;gap:12px;width:100%"><label for="cod">Código da sala, está no tablet</label><input id="cod" maxlength="5" autocapitalize="characters" autocomplete="off" placeholder="ABCDE"><p id="erro" role="alert"></p><button class="b">Entrar na sala</button></form></div><button class="b o" data-a="souTablet">Usar este ecrã como central</button></main>`),ceu('festa');
if('serviceWorker' in navigator&&location.hostname.endsWith('github.io'))navigator.serviceWorker.register('sw.js').catch(()=>{});
