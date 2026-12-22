// Ekranik: service worker tylko po to, żeby panel dało się zainstalować jako aplikację.
// Dane zawsze idą prosto z laptopa, nic nie jest zapisywane w pamięci podręcznej.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',()=>{});
