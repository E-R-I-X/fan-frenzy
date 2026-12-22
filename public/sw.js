// Fan Frenzy's offline helper. Pages always come from the network when there is one (so a new
// version shows straight away) and fall back to the last copy when offline. The site's own
// scripts and styles have unique names, so they're kept once fetched. Nothing else is touched.
const PAGES = 'ff-pages-v1';
const ASSETS = 'ff-assets-v1';
const KEEP = [PAGES, ASSETS];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(PAGES).then((c) => c.add('/')).catch(() => {}));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('ff-') && !KEEP.includes(k)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

async function trim(name, max) {
  const c = await caches.open(name);
  const keys = await c.keys();
  for (let i = 0; i < keys.length - max; i++) await c.delete(keys[i]);
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // pages: network first, saved copy when offline
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            event.waitUntil(caches.open(PAGES).then((c) => c.put(req, copy)).then(() => trim(PAGES, 30)));
          }
          return res;
        })
        .catch(async () => (await caches.match(req)) || (await caches.match('/')) || Response.error()),
    );
    return;
  }

  // built scripts, styles and fonts never change once published
  if (url.pathname.startsWith('/_next/static/')) {
    event.respondWith(
      caches.match(req).then(
        (hit) =>
          hit ||
          fetch(req).then((res) => {
            if (res.ok) {
              const copy = res.clone();
              event.waitUntil(caches.open(ASSETS).then((c) => c.put(req, copy)).then(() => trim(ASSETS, 200)));
            }
            return res;
          }),
      ),
    );
  }
});

// ---------- daily reminders (sent by supabase/functions/send-reminders) ----------
self.addEventListener('push', (event) => {
  let data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch {
    data = { title: 'Fan Frenzy', body: event.data ? event.data.text() : '' };
  }
  event.waitUntil(
    self.registration.showNotification(data.title || 'Your daily is ready 🔥', {
      body: data.body || '10 new questions, one try.',
      icon: '/icons/icon-192.png',
      badge: '/icons/icon-192.png',
      tag: data.tag || 'ff-daily',
      data: { url: data.url || '/?src=reminder' },
      // Android shows these as buttons; iPhones don't (players turn reminders off from the profile page there)
      actions: [
        { action: 'play', title: 'Play now' },
        { action: 'off', title: 'Turn off reminders' },
      ],
    }),
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  if (event.action === 'off') {
    // stop them here and now; the sender forgets this phone the next time it tries (the browser answers 410),
    // and the site clears its own setting the next time it opens
    event.waitUntil(self.registration.pushManager.getSubscription().then((sub) => sub && sub.unsubscribe()));
    return;
  }
  // only ever opens a page on this site
  const to = new URL(event.notification.data?.url || '/', self.location.origin);
  const url = to.origin === self.location.origin ? to.href : `${self.location.origin}/`;
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((wins) => {
      for (const w of wins) if (w.url === url && 'focus' in w) return w.focus();
      return self.clients.openWindow(url);
    }),
  );
});
