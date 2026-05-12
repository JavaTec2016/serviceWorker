//poner nombre de cache y archivos a guardarle
const CACHE_NAME = 'cache-v1';
const ARCHIVOS = ['/', '/index.html']

//inicializacion del worker
self.addEventListener('install', (ev)=>{
    ev.waitUntil(
        caches.open(CACHE_NAME).then(cache=>{
            return cache.addAll(ARCHIVOS);
        })
    )
})
//activacion
//revisa los caches y elimina los que tengan nombres distintos al cache_name
self.addEventListener('activate', ev=>{
    ev.waitUntil(
        caches.keys().then(nombres=>{
            return Promise.all(
                nombres.filter(nombre=>{
                    return nombre !== CACHE_NAME;
                }).map(nombre=>{
                    return caches.delete(nombre)
                })
            )
        })
    )
})

//cache first
//intercepta el fetch, lo busca en cache y si no sale entonces si hace el fetch
self.addEventListener('fetch', event=>{
    event.respondWith(
        caches.match(event.request).then(repsuesta=>{
            if(repsuesta) return repsuesta;
            return fetch(event.request);
        })
    )
})

