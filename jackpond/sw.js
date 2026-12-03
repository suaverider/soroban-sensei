/* Jackpond: keeps this folder on the network (no caching by other service workers on this site). */
self.addEventListener('install',function(){self.skipWaiting();});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim());});
