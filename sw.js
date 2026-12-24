const VERSION="0.50.0";
const BUILD="assets/index-BqLCohHx.js";
const FILES=["alpine.webp","bay.webp","harbor.webp","hero.webp","icon-180.png","icon-192.png","icon-512.png","index.html","licenses.txt","manifest.webmanifest","sakura.webp","assets/blossom-u914X-tE.webp","assets/index-BZjbxWrY.css","assets/index-BqLCohHx.js","assets/machiya-BQ5tx8az.webp","assets/nunito-latin-wght-normal-BzFMHfZw.woff2","assets/palm-B0TtlZzr.webp","assets/race-D0eFFYw9.mp3","assets/riviera-Dn5bPnMq.webp","assets/rubik-latin-wght-normal-CnQIisVs.woff2","assets/signals-CTLEld5w.mp3","assets/spruce-DyhBTz37.webp","assets/tarmac-BLjkRduT.webp"];
const MUSIC="assets/run-DRhht9lG.mp3";
// Compiled with a version-specific list of same-origin, public assets.
const scope = new URL(self.registration.scope)
const prefix = 'coast-dash-app:' + scope.pathname + ':'
const key = prefix + VERSION + ':' + BUILD
const allowed = new Set([...FILES, MUSIC])
const absolute = (path) => new URL(path, scope).href

self.addEventListener('install', (e) =>
  e.waitUntil(
    (async () => {
      const cache = await caches.open(key)
      // Only reuse content-addressed Vite assets from our own prior build.
      // Always fetch the shell and unhashed artwork again.
      const previous = (await caches.keys()).find((k) => k.startsWith(prefix) && k !== key)
      const old = previous ? await caches.open(previous) : null
      const required = []
      for (const name of [...FILES, MUSIC]) {
        const saved = old && name.startsWith('assets/') ? await old.match(absolute(name)) : null
        if (saved) await cache.put(absolute(name), saved)
        else if (name !== MUSIC)
          required.push(
            new Request(absolute(name), {
              cache: name.startsWith('assets/') ? 'default' : 'reload',
            }),
          )
      }
      await cache.addAll(required)
      const html = await (await cache.match(absolute('index.html'))).text()
      if (!html.includes(BUILD)) throw Error('Incomplete deployment')
      await self.skipWaiting()
    })(),
  ),
)

self.addEventListener('activate', (e) =>
  e.waitUntil(
    (async () => {
      await self.clients.claim()
      for (const k of await caches.keys())
        if (k.startsWith(prefix) && k !== key) await caches.delete(k)
    })(),
  ),
)

self.addEventListener('message', (e) => {
  if (e.data === 'version') e.ports[0]?.postMessage(VERSION)
})

self.addEventListener('fetch', (event) => {
  const request = event.request
  if (request.method !== 'GET' || request.headers.has('range')) return
  const url = new URL(request.url)
  if (url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return
  const name = url.pathname.slice(scope.pathname.length)
  // Keep releases visible on reload. Never swap a game in progress.
  if (request.mode === 'navigate' && (name === '' || name === 'index.html')) {
    event.respondWith(
      (async () => {
        try {
          const res = await fetch(request, { cache: 'no-store' })
          if (res.ok || res.status < 500) return res
        } catch {}
        return (await caches.match(absolute('index.html'), { cacheName: key })) || Response.error()
      })(),
    )
    return
  }
  if (!allowed.has(name) || url.search) return
  event.respondWith(
    (async () => {
      const cache = await caches.open(key)
      const old = await cache.match(request)
      if (old) return old
      const res = await fetch(request)
      if (name === MUSIC && res.ok)
        try {
          await cache.put(request, res.clone())
        } catch {}
      return res
    })(),
  )
})
