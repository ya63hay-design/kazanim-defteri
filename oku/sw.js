// Oku! — çevrimdışı önbellek (sürüm fdf86acb)
const V="oku-fdf86acb";
const ASSETS=["./", "index.html", "manifest.webmanifest", "fonts/fonts.css", "fonts/amiri-arabic-400-normal.woff2", "fonts/amiri-arabic-700-normal.woff2", "fonts/amiri-latin-400-normal.woff2", "fonts/amiri-latin-700-normal.woff2", "fonts/amiri-latin-ext-400-normal.woff2", "fonts/amiri-latin-ext-700-normal.woff2", "fonts/amiri-quran-arabic-400-normal.woff2", "fonts/amiri-quran-latin-400-normal.woff2", "fonts/ibm-plex-sans-latin-500-normal.woff2", "fonts/ibm-plex-sans-latin-600-normal.woff2", "fonts/ibm-plex-sans-latin-ext-500-normal.woff2", "fonts/ibm-plex-sans-latin-ext-600-normal.woff2", "fonts/literata-latin-ext-opsz-normal.woff2", "fonts/literata-latin-opsz-normal.woff2", "icons/apple-touch-icon.png", "icons/favicon-32.png", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-192.png", "icons/maskable-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
function zamanAsimi(ms){return new Promise((_,red)=>setTimeout(()=>red(new Error("zaman")),ms));}
self.addEventListener("fetch",e=>{
  const r=e.request; if(r.method!=="GET")return;
  const u=new URL(r.url); if(u.origin!==location.origin)return;
  if(r.mode==="navigate"){
    e.respondWith(Promise.race([fetch(r),zamanAsimi(4000)]).then(res=>{
      if(res&&res.ok){const c=res.clone();caches.open(V).then(x=>x.put("index.html",c));}
      return res;
    }).catch(()=>caches.match("index.html").then(m=>m||caches.match("./"))));
    return;
  }
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r).then(res=>{
    if(res&&res.ok){const c=res.clone();caches.open(V).then(x=>x.put(r,c));}
    return res;
  })));
});
