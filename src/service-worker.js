const CACHE_NAME = 'vector-tiles-cache-1';
// Match any URL ending in /z/x/y.pbf (z/x/y are numbers)
const TILE_REGEX = /\/\d+\/\d+\/\d+\.pbf$/;

self.addEventListener('install', (event) => {
	// Skip waiting so the SW activates immediately
	self.skipWaiting();
});

self.addEventListener('activate', (event) => {
	// Claim clients immediately so the SW controls pages right away
	event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
	const url = new URL(event.request.url);

	if (TILE_REGEX.test(url.pathname)) {
		event.respondWith(
			(async () => {
				const cache = await caches.open(CACHE_NAME);
				const cachedResponse = await cache.match(event.request);
				if (cachedResponse) {
					// console.log('Tile served from cache:', event.request.url);
					return cachedResponse;
				}

				try {
					const response = await fetch(event.request);
					if (response.ok) {
						await cache.put(event.request, response.clone());
						console.log('Tile fetched from network and cached:', event.request.url);
					}
					return response;
				} catch (err) {
					console.error('Tile fetch failed:', event.request.url, err);
					return new Response('Tile fetch failed', { status: 502 });
				}
			})()
		);
	}
});
