/* LernDax – Service Worker: App läuft auch offline.
 * Eigene Dateien: immer zuerst frisch vom Server, der Speicher ist nur der Offline-Ersatz.
 * So kommen Änderungen sofort an. Bei neuer Version VERSION erhöhen. */
const VERSION = 'lerndax-v131';
const SHELL = [
  './', './index.html', './manifest.webmanifest', './plattform/config.js', './plattform/sync.js', './plattform/avatare.js', './plattform/belohnung.js', './belohnung/', './belohnung/index.html', './belohnung/spiele.js', './plattform/trainings.js', './plattform/faecher.js', './plattform/symbole.js', './plattform/fach.js', './plattform/fach.css', './plattform/bausteine.js', './plattform/erklaer.js',
  './deutsch/', './deutsch/index.html', './deutsch/themen/klasse5.js', './deutsch/themen/klasse5-knobel.js', './deutsch/erklaerungen/klasse5.js', './deutsch/erklaerungen/entdecken.js', './deutsch/symbole.js',
  './englisch/', './englisch/index.html', './englisch/themen/klasse5.js', './englisch/themen/klasse5-knobel.js', './englisch/erklaerungen/klasse5.js', './englisch/erklaerungen/entdecken.js', './englisch/symbole.js', './englisch/audio/us/index.json', './englisch/audio/gb/index.json', // Sammeldateien der Aufnahmen (englisch/audio/*/<thema>.bin) werden beim ersten Öffnen eines Themas gespeichert
  './bio/', './bio/index.html', './bio/bildnachweis.html', './bio/themen/basis.js', './bio/themen/klasse5-1.js', './bio/themen/klasse5-2.js', './bio/themen/klasse5-kriechtiere.js', './bio/themen/klasse5-3.js', './bio/themen/klasse5-knobel.js', './bio/erklaerungen/klasse5.js', './bio/erklaerungen/entdecken.js', './bio/symbole.js',
  './geografie/', './geografie/index.html', './geografie/bildnachweis.html', './geografie/karten/daten.js', './geografie/karten/karten.js', './geografie/themen/basis.js', './geografie/themen/zeichnungen.js', './geografie/themen/klasse5-1.js', './geografie/themen/klasse5-2.js', './geografie/themen/klasse5-3.js', './geografie/themen/fotos.js', './geografie/themen/klasse5-knobel.js', './geografie/erklaerungen/klasse5.js', './geografie/erklaerungen/entdecken.js', './geografie/symbole.js',
  './technik/', './technik/index.html', './technik/bildnachweis.html', './technik/themen/basis.js', './technik/themen/zeichnungen.js', './technik/themen/klasse5-1.js', './technik/themen/klasse5-2.js', './technik/themen/klasse5-3.js', './technik/themen/fotos.js', './technik/themen/klasse5-knobel.js', './technik/erklaerungen/klasse5.js', './technik/erklaerungen/entdecken.js', './technik/symbole.js',
  './geschichte/', './geschichte/index.html', './geschichte/themen/klasse5.js', './geschichte/themen/klasse5-knobel.js', './geschichte/erklaerungen/klasse5.js', './geschichte/erklaerungen/entdecken.js', './geschichte/symbole.js',
  './mathe/', './mathe/index.html', './mathe/generatoren/klasse5.js', './mathe/generatoren/klasse5-luecken.js', './mathe/generatoren/klasse5-abgleich.js', './mathe/generatoren/klasse5-buch.js', './mathe/generatoren/klasse5-knobel.js', './mathe/symbole.js',
  './mathe/erklaerungen/klasse5.js', './mathe/erklaerungen/klasse5-luecken.js', './mathe/erklaerungen/klasse5-buch.js', './mathe/erklaerungen/klasse5-abgleich.js', './mathe/erklaerungen/entdecken.js',
  './icons/dachs.svg', './icons/madax.svg', './icons/madax-klein.svg', './icons/madax-staunt.svg', './icons/dedax.svg', './icons/endax.svg', './icons/biodax.svg', './icons/gedax.svg', './icons/geodax.svg', './icons/tecdax.svg', './icons/icon-192-v4.png', './icons/icon-512-v4.png',
  './icons/apple-touch-icon-v4.png', './icons/favicon-v4.png',
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION)
    .then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const own = url.origin === location.origin;
  const cdn = /fonts\.(googleapis|gstatic)\.com$|cdn\.jsdelivr\.net$|^(commons|upload)\.wikimedia\.org$/.test(url.hostname); // auch die Fotos in BioDax
  if (!own && !cdn) return; // Datenbank-Anfragen nie zwischenspeichern
  if (own) {
    // Netz zuerst (ohne veralteten Browser-Cache), offline aus dem Speicher
    e.respondWith(fetch(req, { cache: 'no-cache' })
      .then((res) => { if (res && res.ok) { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); } return res; })
      .catch(() => caches.match(req, { ignoreSearch: true }).then((hit) => hit || caches.match('./index.html'))));
    return;
  }
  // Schriften & Bibliotheken: Speicher zuerst (ändern sich nicht)
  e.respondWith(caches.open(VERSION).then(async (c) => {
    const hit = await c.match(req);
    if (hit) return hit;
    const res = await fetch(req);
    if (res && (res.ok || res.type === 'opaque')) c.put(req, res.clone());
    return res;
  }));
});
