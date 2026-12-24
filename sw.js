const VERSION="0.62.0";
const BUILD="assets/index-C_M3EHjv.js";
const FILES=["alpine.webp","bay.webp","harbor.webp","hero.webp","icon-180.png","icon-192.png","icon-512.png","index.html","licenses.txt","manifest.webmanifest","sakura.webp","sunset.webp","assets/blossom-u914X-tE.webp","assets/index-ByBEkAuP.css","assets/index-C_M3EHjv.js","assets/machiya-BQ5tx8az.webp","assets/nunito-latin-wght-normal-BzFMHfZw.woff2","assets/palm-B0TtlZzr.webp","assets/race-D0eFFYw9.mp3","assets/riviera-Dn5bPnMq.webp","assets/rubik-latin-wght-normal-CnQIisVs.woff2","assets/signals-CTLEld5w.mp3","assets/spruce-DyhBTz37.webp","assets/tarmac-BLjkRduT.webp"];
const MUSIC="assets/run-DRhht9lG.mp3";
const FINGERPRINTS={"alpine.webp":"ece089f6da72c5df6a994af35452673c0ec1f2060b1a1798e370714af552414e","bay.webp":"1a088499d3d0e7d3bba38d2bde71b4419cbbe17f28c65601d30d4a3b70f46769","harbor.webp":"d9dc85a0b3690bbb8d303fb2f25505fb83ad95bde66de14e764f166987ed9533","hero.webp":"5e8a8734e28b12247d37aaac80facd96283aeda0b81143c4ed8aa3535fed6186","icon-180.png":"e768b7fe3a25c4eaad8b5fd7ab5fa22d2d3268d8b79cf85808261c1d2ab6692b","icon-192.png":"3878b6d438a9084841747f066099e075f365fda5478288baccf14fa55d5891f4","icon-512.png":"86aa368643248a11674b2450850d64fbecbb75678ae01484bc090498371c2e3e","licenses.txt":"ccbc656a93b380510a6d6b21d9104d8cd080f21b93b0b7c56e3db2341e19e958","manifest.webmanifest":"c9b674af24b4abee1b5e6061b6867be01aa3113850c1bff5617cde06f663f818","sakura.webp":"e3b0f351758ac921b933267f4343eedf9a8d8a0e3e15d83b78786226661bd88b","sunset.webp":"4d32ed8fa94bcbb813b6febea5cd68d76b5a1f8c8c3963267be7821c328c21c5"};
// Compiled with a version-specific list of same-origin, public assets.
const scope = new URL(self.registration.scope)
const prefix = 'coast-dash-app:' + scope.pathname + ':'
const key = prefix + VERSION + ':' + BUILD
const allowed = new Set([...FILES, MUSIC])
const absolute = (path) => new URL(path, scope).href

// Public art, icons and the manifest have stable URLs. Verify the bytes
// before reusing them, including when upgrading from an older installer.
async function unchanged(name, saved) {
  if (name.startsWith('assets/')) return true
  if (!FINGERPRINTS[name] || !self.crypto?.subtle) return false
  try {
    const bytes = await saved.clone().arrayBuffer()
    const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes))
    return (
      Array.from(digest, (n) => n.toString(16).padStart(2, '0')).join('') === FINGERPRINTS[name]
    )
  } catch {
    return false
  }
}

self.addEventListener('install', (e) =>
  e.waitUntil(
    (async () => {
      const cache = await caches.open(key)
      const previous = (await caches.keys()).find((k) => k.startsWith(prefix) && k !== key)
      const old = previous ? await caches.open(previous) : null
      const required = []
      for (const name of [...FILES, MUSIC]) {
        const saved = old && name !== 'index.html' ? await old.match(absolute(name)) : null
        if (saved && (await unchanged(name, saved))) await cache.put(absolute(name), saved)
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
