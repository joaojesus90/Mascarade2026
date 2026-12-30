// Céu da noite: fogo de artifício, pó de ouro e o anel de fogo, num só canvas por trás dos jogos.
const cv=document.getElementById('ceu'),g=cv.getContext('2d');
const calma=matchMedia('(prefers-reduced-motion:reduce)').matches;
let W=0,H=0,k=1,P=[],modo='calmo',prox=600,alvo=null,t0=0,vivo=false;
const cache={};
function luz(c){if(cache[c])return cache[c];const s=document.createElement('canvas');s.width=s.height=48;const x=s.getContext('2d'),r=x.createRadialGradient(24,24,0,24,24,24);r.addColorStop(0,'#fff');r.addColorStop(.16,c);r.addColorStop(.42,c+'66');r.addColorStop(1,c+'00');x.fillStyle=r;x.fillRect(0,0,48,48);return cache[c]=s}
const COR=['#ffd36b','#ffd36b','#ff5f86','#fff0c2','#4fe0b8','#6fa8ff','#ff9a3d'],r=(a,b)=>a+Math.random()*(b-a);
function mede(){k=Math.min(devicePixelRatio||1,1.5);W=innerWidth;H=innerHeight;cv.width=W*k;cv.height=H*k;g.setTransform(k,0,0,k,0,0)}
const pó=Array.from({length:42},()=>({x:Math.random(),y:Math.random(),v:r(.004,.018),f:r(0,6),s:r(3,10)}));
export function rebenta(x=r(.08,.92)*W,y=r(.06,.4)*H,e=1){const c=COR[Math.random()*COR.length|0],c2=Math.random()<.4?'#fff0c2':c,tipo=Math.random(),n=Math.round((tipo<.3?70:54)*Math.min(1,W/700+.35)),v=r(110,230)*e;
 if(P.length>900)return;for(let i=0;i<n;i++){const a=i/n*6.283+r(-.05,.05),s=tipo>.8?v:v*Math.sqrt(Math.random());P.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,c:i%3?c:c2,l:0,d:tipo<.3?r(1.6,2.7):r(.9,1.7),s:r(5,10),g:tipo<.3?70:46,a:tipo<.3?.965:.972})}
 P.push({x,y,vx:0,vy:0,c:'#fff0c2',l:0,d:.22,s:150*e,g:0,a:1})}
function sobe(){const x=r(.1,.9)*W;P.push({x,y:H,vx:r(-18,18),vy:-H*r(.9,1.15),c:'#ffd36b',l:0,d:r(.62,.8),s:7,g:0,a:1,f:1})}
export function ceu(m,el){modo=m;alvo=el||null;if(calma){g.clearRect(0,0,W,H);for(const p of pó)g.drawImage(luz('#ffd36b'),p.x*W,p.y*H,p.s,p.s);return}if(!vivo){vivo=true;t0=performance.now();requestAnimationFrame(passo)}}
function passo(t){if(document.hidden){vivo=false;return}const dt=Math.min(.05,(t-t0)/1000);t0=t;
 g.globalCompositeOperation='destination-out';g.fillStyle=`rgba(0,0,0,${modo==='anel'?.34:.2})`;g.fillRect(0,0,W,H);g.globalCompositeOperation='lighter';
 prox-=dt*1000;if(prox<0){if(modo==='festa'){sobe();prox=r(700,2100)}else if(modo==='gala'){sobe();if(Math.random()<.6)sobe();prox=r(160,420)}else prox=500}
 if(modo==='anel'&&alvo?.isConnected){const b=alvo.getBoundingClientRect(),cx=b.left+b.width/2,cy=b.top+b.height/2,R=b.width/2*.985;for(let i=0;i<13;i++){const a=r(0,6.283);P.push({x:cx+Math.cos(a)*R,y:cy+Math.sin(a)*R,vx:Math.cos(a)*14+r(-10,10),vy:r(-150,-40)+Math.sin(a)*12,c:['#ff5a14','#ff8a1f','#ffc14a','#e0260a'][Math.random()*4|0],l:0,d:r(.4,1.15),s:r(18,62),g:-60,a:.98,q:1})}}
 for(const p of pó){p.y-=p.v*dt;if(p.y<-.02){p.y=1.02;p.x=Math.random()}g.globalAlpha=.1+.26*Math.abs(Math.sin(t/900+p.f));g.drawImage(luz('#ffd36b'),p.x*W+Math.sin(t/2400+p.f)*14,p.y*H,p.s,p.s)}
 P=P.filter(p=>{p.l+=dt;const q=p.l/p.d;if(q>=1){if(p.f)rebenta(p.x,p.y);return false}p.vx*=p.a;p.vy=p.vy*p.a+p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;const s=p.s*(p.q?1-q*.6:1);g.globalAlpha=p.q?(1-q)*.62:q>.6?(1-q)/.4*(Math.random()<.25?.35:1):1;g.drawImage(luz(p.c),p.x-s/2,p.y-s/2,s,s);return true});
 g.globalAlpha=1;requestAnimationFrame(passo)}
addEventListener('resize',mede);mede();
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!calma&&!vivo){vivo=true;t0=performance.now();requestAnimationFrame(passo)}});
