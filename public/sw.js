// Fan Frenzy's offline helper. Pages come from the network when it answers quickly (so a new version shows
// straight away). When it's slow, a page opened in the last few days opens from its saved copy after a moment, and
// the newest version is fetched behind it for next time. The same copy is used when a page can't be loaded at all.
// A page with no saved copy shows cant-reach.html: some mobile networks block the site's servers, and
// showing the saved home page instead made every tap look broken. The site's own
// scripts and styles have unique names, so they're kept once fetched. Nothing else is touched.
const PAGES = 'ff-pages-v1';
const ASSETS = 'ff-assets-v1';
const HELP = 'ff-help-v1';
const KEEP = [PAGES, ASSETS, HELP];
const HELP_PAGE = '/cant-reach.html';
/** A blocked network leaves a page hanging for a minute or more, so stop waiting after this long. */
const WAIT = 8000;
/** With a saved copy of the page to show, there's less reason to wait. */
const WAIT_SAVED = 5000;
/** With a saved copy that's recent and complete, a slow network gets only this long before the copy is shown. */
const HEAD_START = 700;
const RECENT = 3 * 86400000;
/** Once a tap has already waited in vain, or a saved copy has just been shown, the network is known to be bad. */
const WAIT_KNOWN = 3000;
let badUntil = 0; // a saved copy was shown not long ago
let tapFailed = 0; // when a tap on a link last got no answer

self.addEventListener('install', (event) => {
  event.waitUntil(
    Promise.all([
      fetch('/').then((res) => (res.ok ? keep('/', res) : null)).catch(() => {}),
      caches.open(HELP).then((c) => c.add(new Request(HELP_PAGE, { cache: 'reload' }))).catch(() => {}),
    ]),
  );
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

/** The scripts, styles and fonts a page needs, read from the page itself. */
function partsOf(html) {
  // very old browsers' extra script is left out: phones that can run this file never fetch it
  const page = html.replace(/<script[^>]*nomodule[^>]*>/gi, '');
  return [...new Set(page.match(/\/_next\/static\/[\w./~-]+\.(?:js|css|woff2)/g) || [])];
}

/** Saves a page and everything it needs, so the copy still works after the site has been updated. */
async function keep(req, res) {
  const html = await res.clone().text();
  await (await caches.open(PAGES)).put(req, res);
  await trim(PAGES, 30);
  const assets = await caches.open(ASSETS);
  await Promise.all(
    partsOf(html).map(async (url) => {
      if (await assets.match(url)) return;
      // the page has just loaded these, so they nearly always come from the browser's own store, not the network
      const part = await fetch(url).catch(() => null);
      if (part && part.ok) await assets.put(url, part);
    }),
  );
  await trim(ASSETS, 300);
}

/** Whether a saved copy is good enough to show without waiting long for the network. */
async function ready(saved) {
  const at = Date.parse(saved.headers.get('date') || '');
  if (!at || Date.now() - at > RECENT) return false;
  const parts = partsOf(await saved.clone().text());
  if (!parts.length) return false;
  const assets = await caches.open(ASSETS);
  return (await Promise.all(parts.map((url) => assets.match(url)))).every(Boolean);
}

/** The saved copy of a page. `?play=10` and the like are read in the browser, so the plain page will do. */
async function savedCopy(req) {
  const c = await caches.open(PAGES);
  return (await c.match(req)) || (await c.matchAll(req, { ignoreSearch: true })).pop();
}

/** Gives up on a request after `ms`, instead of leaving the player looking at nothing. */
function within(promise, ms) {
  let timer;
  const late = new Promise((_, no) => {
    timer = setTimeout(() => no(new Error('late')), ms);
  });
  promise.catch(() => {}); // it may still fail after we've stopped waiting
  return Promise.race([promise, late]).finally(() => clearTimeout(timer));
}

/** A tap on a link asks for the next page's contents in the background. If that fails, Next opens the page itself (see page()). */
async function contents(req) {
  try {
    return await within(fetch(req), Date.now() < badUntil ? WAIT_KNOWN : WAIT);
  } catch {
    tapFailed = Date.now();
    return Response.error();
  }
}

async function page(event) {
  const req = event.request;
  const net = fetch(req).then((res) => {
    if (res.ok && !res.redirected) event.waitUntil(keep(req, res.clone()).catch(() => {}));
    return res;
  });
  net.catch(() => {}); // handled below
  const saved = await savedCopy(req);
  const known = Date.now() - tapFailed < 2000;
  tapFailed = 0;
  const quick = saved && !known && (await ready(saved));
  try {
    const res = await within(net, known ? WAIT_KNOWN : quick ? HEAD_START : saved ? WAIT_SAVED : WAIT);
    badUntil = 0;
    return res;
  } catch {
    if (quick) {
      // slow, or really not there? Find out behind the page, so later taps know how long to wait
      event.waitUntil(within(net, WAIT_SAVED).then(() => (badUntil = 0), () => (badUntil = Date.now() + 120000)));
    } else if (saved) badUntil = Date.now() + 120000;
    return saved || (await caches.match(HELP_PAGE)) || Response.error();
  }
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // pages: network first, then the saved copy, then "can't reach"
  if (req.mode === 'navigate') {
    event.respondWith(page(event));
    return;
  }

  if (req.headers.get('RSC')) {
    event.respondWith(contents(req));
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
              event.waitUntil(caches.open(ASSETS).then((c) => c.put(req, copy)).then(() => trim(ASSETS, 300)));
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
