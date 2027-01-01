// Rede primeiro, cópia guardada se falhar: os jogos de tablet abrem mesmo sem internet.
const C='mascarade-4',F=['./','index.html','style.css?v=4','app.js?v=4','content.js','masks.js','net.js','fx.js','config.js','vendor/qrcode.js','vendor/mqtt.min.js','fonts/limelight.woff2','fonts/outfit.woff2','icon.svg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith('mascarade')).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))))});
