const NAZWA_CACHE = "okienka-v19";

const plikiDoZapisu = new Array(
    "./",
    "index.html",
    "styles/style1.css",
    "styles/style2.css",
    "styles/style3.css",
    "plany.js",
    "app.js",
    "ui.js",
    "odliczanie.js",
    "moj-dzien.js",
    "manifest.json",
    "plany-z-uczelni.json",
    "dodatkowe.js",
    "images/ikona-192.png",
    "images/ikona-512.png",
    "images/loga_uczelni/logo-agh.png",
    "images/loga_uczelni/logo-pk.png",
    "images/loga_uczelni/logo-uek.png",
    "images/loga_uczelni/logo-uj.png",
    "images/pfp/nina.jpg",
    "images/pfp/ola.jpg",
    "images/pfp/kuba.jpg",
    "images/pfp/wojtek.jpg",
    "images/pfp/natala.jpg",
    "images/pfp/szymon.jpg",
    "images/pfp/lena.jpg",
    "images/pfp/klara.jpg",
    "images/pfp/jagoda.jpg",
    "images/pfp/magda.jpg",
);

self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(NAZWA_CACHE).then(cache => {
            return cache.addAll(plikiDoZapisu);
        })
    );
    self.skipWaiting();
});

self.addEventListener("activate", event => {
    event.waitUntil(
        caches.keys().then(klucze => {
            return Promise.all(
                klucze
                    .filter(klucz => klucz !== NAZWA_CACHE)
                    .map(klucz => caches.delete(klucz))
            );
        })
    );
    self.clients.claim();
});

self.addEventListener("fetch", event => {
    if (!event.request.url.startsWith(self.location.origin)) return;

    event.respondWith(
        fetch(event.request)
            .then(odpowiedz => {
                const kopia = odpowiedz.clone();
                caches.open(NAZWA_CACHE).then(cache => cache.put(event.request, kopia));
                return odpowiedz;
            })
            .catch(() => caches.match(event.request))
    );
});
