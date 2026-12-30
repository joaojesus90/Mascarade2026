// Ligação entre o tablet e os telemóveis. Dois caminhos em simultâneo:
//  1) MQTT em servidores públicos, funciona sem configuração;
//  2) Firestore, se as regras do projeto tiverem o bloco "mascarade".
// Cada mensagem é o estado completo e tem número de ordem, por isso repetições e atrasos não fazem mal.
// Tudo vai cifrado com uma chave derivada do código da sala.
import { firebaseConfig } from './config.js';
const te=new TextEncoder(), td=new TextDecoder();
const local=/^(localhost|127\.0\.0\.1)$/.test(location.hostname);
const over=local&&new URLSearchParams(location.search).get('b');
const BROKERS=over?[over]:['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt','wss://test.mosquitto.org:8081/mqtt'];
const b64=u=>{let s='';for(const x of new Uint8Array(u))s+=String.fromCharCode(x);return btoa(s)}, ub=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));

export class Net{
 constructor(room,role,pid,onMsg,onStatus){Object.assign(this,{room,role,pid,onMsg,onStatus,up:new Set(),cl:[],fs:null,last:null,dead:false});this.ready=this.init().catch(e=>console.warn('ligação',e))}
 async init(){
  const h=await crypto.subtle.digest('SHA-256',te.encode('mascarade26|'+this.room));
  this.base=b64(h).replace(/[^a-z0-9]/gi,'').slice(0,20);
  const k=await crypto.subtle.importKey('raw',te.encode(this.room),'PBKDF2',false,['deriveKey']);
  this.key=await crypto.subtle.deriveKey({name:'PBKDF2',salt:te.encode('mascarade26'),iterations:60000,hash:'SHA-256'},k,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
  if(this.dead)return;
  this.mqtt(); if(!over)this.fire().catch(e=>console.info('Firestore indisponível:',e.code||e.message));
 }
 async enc(o){const iv=crypto.getRandomValues(new Uint8Array(12)),c=await crypto.subtle.encrypt({name:'AES-GCM',iv},this.key,te.encode(JSON.stringify(o)));return b64(iv)+'.'+b64(c)}
 async got(s){try{const [i,c]=s.split('.');this.onMsg(JSON.parse(td.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:ub(i)},this.key,ub(c)))))}catch{}}
 st(n,on){on?this.up.add(n):this.up.delete(n);this.onStatus?.(this.up.size)}
 mqtt(){
  if(!self.mqtt)return; const T='mascarade26/'+this.base, sub=this.role==='host'?T+'/p/+':T+'/h';
  BROKERS.forEach((u,i)=>{let c;try{c=self.mqtt.connect(u,{clientId:'m26'+Math.random().toString(36).slice(2,12),reconnectPeriod:2500,connectTimeout:8000,keepalive:30,clean:true})}catch{return}
   c.on('connect',()=>{c.subscribe(sub,{qos:1},e=>{if(!e){this.st('m'+i,true);if(this.last)c.publish(this.topic(T),this.last,{qos:1,retain:true})}})});
   c.on('message',(t,m)=>m.length&&this.got(m.toString()));c.on('close',()=>this.st('m'+i,false));c.on('error',()=>{});this.cl.push(c)});
  this.T=T}
 topic(T){return this.role==='host'?T+'/h':T+'/p/'+this.pid}
 async fire(){
  const f=await import('./vendor/firebase.js');if(this.dead)return;
  const db=f.initializeFirestore(f.initializeApp(firebaseConfig,'m'+Date.now()),{experimentalAutoDetectLongPolling:true});
  const room=f.doc(db,'mascarade',this.base), ps=f.collection(db,'mascarade',this.base,'p');
  const fail=e=>{this.st('f',false);this.fs=null;console.info('Firestore indisponível:',e.code)};
  const okay=()=>{if(!this.fs){this.fs={put:d=>f.setDoc(this.role==='host'?room:f.doc(ps,this.pid),{d,t:f.serverTimestamp()}).catch(fail)};this.st('f',true);if(this.last)this.fs.put(this.last)}};
  this.unf=this.role==='host'
   ?f.onSnapshot(ps,s=>{if(s.metadata.fromCache)return;okay();s.docChanges().forEach(c=>c.type!=='removed'&&this.got(c.doc.data().d))},fail)
   :f.onSnapshot(room,s=>{if(s.metadata.fromCache)return;okay();s.exists()&&this.got(s.data().d)},fail)}
 async send(o){await this.ready;if(!this.key||this.dead)return;const n=this.n=(this.n||0)+1,s=await this.enc(o);if(n!==this.n)return;this.last=s;
  for(const c of this.cl)if(c.connected)c.publish(this.topic(this.T),s,{qos:1,retain:true});this.fs?.put(s)}
 wake(){for(const c of this.cl)if(!c.connected)try{c.reconnect()}catch{}}
 close(clear){if(clear&&this.T)for(const c of this.cl)if(c.connected)c.publish(this.topic(this.T),'',{retain:true});this.dead=true;setTimeout(()=>this.cl.forEach(c=>c.end(true)),400);this.unf?.()}
}
