const CACHE_NAME = 'ejc-cifras-v103';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './turso-sync.js',
  './manifest.json',
  './logo.jpg',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './partitura-exemplo-violino.svg',
  './partitura-exemplo-sax.svg',
  './partituras/alegres-vamos-a-casa-do-pai-p1.svg',
  './partituras/kyrie-eleison-jmj-rio-2013-p1.svg',
  './partituras/tao-sublime-sacramento-p1.svg',
  './partituras/alegres-vamos-a-casa-do-pai.pdf',
  './partituras/kyrie-eleison-jmj-rio-2013.pdf',
  './partituras/tao-sublime-sacramento.pdf',
  './partituras/vamos-celebrar-p1.svg',
  './partituras/vamos-celebrar.pdf',
  './partituras/eu-te-levantarei-p1.svg',
  './partituras/eu-te-levantarei.pdf',
  './partituras/um-coracao-para-amar-p1.svg',
  './partituras/um-coracao-para-amar.pdf',
  './partituras/senhor-que-vieste-salvar-p1.svg',
  './partituras/senhor-que-vieste-salvar.pdf',
  './partituras/sobe-a-jerusalem-p1.svg',
  './partituras/sobe-a-jerusalem.pdf',
  './partituras/gloria-gloria-anjos-do-ceu-p1.svg',
  './partituras/gloria-gloria-anjos-do-ceu.pdf',
  './partituras/vigia-esperando-a-aurora-p1.svg',
  './partituras/vigia-esperando-a-aurora.pdf',
  './partituras/quero-te-dar-a-paz-p1.svg',
  './partituras/quero-te-dar-a-paz.pdf',
  './partituras/acalma-minha-tempestade-p1.svg',
  './partituras/acalma-minha-tempestade.pdf',
  './partituras/ninguem-te-ama-como-eu-p1.svg',
  './partituras/ninguem-te-ama-como-eu.pdf',
  './partituras/o-senhor-e-rei-p1.svg',
  './partituras/o-senhor-e-rei.pdf',
  './partituras/yeshua-p1.svg',
  './partituras/yeshua.pdf',
  './partituras/consagracao-a-nossa-senhora-p1.svg',
  './partituras/consagracao-a-nossa-senhora.pdf',
  './partituras/casa-p1.svg',
  './partituras/casa.pdf',
  './partituras/mistica-sublime-p1.svg',
  './partituras/mistica-sublime.pdf',
  './partituras/daqui-do-meu-lugar-p1.svg',
  './partituras/daqui-do-meu-lugar.pdf',
  './partituras/a-nos-descei-divina-luz-p1.svg',
  './partituras/a-nos-descei-divina-luz.pdf',
  './partituras/senhor-quem-entrara-p1.svg',
  './partituras/senhor-quem-entrara.pdf',
  './partituras/terra-seca-p1.svg',
  './partituras/terra-seca.pdf',
  './partituras/santo-iii-p1.svg',
  './partituras/santo-iii.pdf',
  './partituras/kyrie-capella-p1.svg',
  './partituras/kyrie-capella.pdf',
  './partituras/aleluia-a-minha-alma-abrirei-p1.svg',
  './partituras/aleluia-a-minha-alma-abrirei.pdf',
  './partituras/podes-reinar-p1.svg',
  './partituras/podes-reinar.pdf',
  './partituras/maria-de-nazare-p1.svg',
  './partituras/maria-de-nazare.pdf',
  './partituras/em-teu-altar-p1.svg',
  './partituras/em-teu-altar.pdf',
  './partituras/teus-planos-p1.svg',
  './partituras/teus-planos.pdf',
  './partituras/cordeiro-de-deus-amor-e-adoracao-p1.svg',
  './partituras/cordeiro-de-deus-amor-e-adoracao.pdf',
  './partituras/alguem-do-povo-exclama-p1.svg',
  './partituras/alguem-do-povo-exclama.pdf',
  './partituras/romanos-12-p1.svg',
  './partituras/romanos-12.pdf',
  './partituras/deixa-deus-sonhar-em-ti-p1.svg',
  './partituras/deixa-deus-sonhar-em-ti.pdf',
  './partituras/fogo-abrasador-p1.svg',
  './partituras/fogo-abrasador.pdf',
  './partituras/tomado-pela-mao-p1.svg',
  './partituras/tomado-pela-mao.pdf',
  './partituras/quem-nos-separara-p1.svg',
  './partituras/quem-nos-separara.pdf',
  './partituras/em-nome-do-pai-p1.svg',
  './partituras/em-nome-do-pai.pdf',
  './partituras/maria-de-deus-nossa-senhora-da-paz-p1.svg',
  './partituras/maria-de-deus-nossa-senhora-da-paz.pdf',
  './partituras/vejam-eu-andei-pelas-vilas-p1.svg',
  './partituras/vejam-eu-andei-pelas-vilas.pdf',
  './partituras/tua-palavra-e-como-fogo-p1.svg',
  './partituras/tua-palavra-e-como-fogo.pdf',
  './partituras/aleluia-quando-estamos-unidos-p1.svg',
  './partituras/aleluia-quando-estamos-unidos.pdf',
  './partituras/espirito-enche-a-minha-vida-p1.svg',
  './partituras/espirito-enche-a-minha-vida.pdf',
  './partituras/abraco-de-pai-p1.svg',
  './partituras/abraco-de-pai.pdf',
  './partituras/imaculada-maria-de-deus-p1.svg',
  './partituras/imaculada-maria-de-deus.pdf',
  './partituras/coracao-novo-p1.svg',
  './partituras/coracao-novo.pdf',
  './partituras/cheiro-de-rosas-p1.svg',
  './partituras/cheiro-de-rosas.pdf',
  './partituras/povo-de-deus-foi-assim-p1.svg',
  './partituras/povo-de-deus-foi-assim.pdf',
  './partituras/gloria-a-deus-nas-alturas-2-p1.svg',
  './partituras/gloria-a-deus-nas-alturas-2.pdf',
  './partituras/quando-teu-pai-revelou-p1.svg',
  './partituras/quando-teu-pai-revelou.pdf',
  './partituras/eu-sou-o-pao-que-vem-do-ceu-p1.svg',
  './partituras/eu-sou-o-pao-que-vem-do-ceu.pdf',
  './partituras/quem-e-esta-que-avanca-como-aurora-p1.svg',
  './partituras/quem-e-esta-que-avanca-como-aurora.pdf',
  './partituras/cordeiro-shalom-p1.svg',
  './partituras/cordeiro-shalom.pdf',
  './partituras/gloria-a-deus-nas-alturas-p1.svg',
  './partituras/gloria-a-deus-nas-alturas.pdf',
  './partituras/estrangeiro-aqui-p1.svg',
  './partituras/estrangeiro-aqui.pdf',
  './partituras/vamos-cantar-p1.svg',
  './partituras/vamos-cantar.pdf',
  './partituras/vai-falar-no-evangelho-p1.svg',
  './partituras/vai-falar-no-evangelho.pdf',
  './partituras/olho-em-tudo-p1.svg',
  './partituras/olho-em-tudo.pdf',
  './partituras/aleluia-tempo-da-quaresma-ou-advento-p1.svg',
  './partituras/aleluia-tempo-da-quaresma-ou-advento.pdf',
  './partituras/vem-vem-espirito-santo-p1.svg',
  './partituras/vem-vem-espirito-santo.pdf',
  './partituras/chuva-de-graca-p1.svg',
  './partituras/chuva-de-graca.pdf',
  './partituras/a-mesa-santa-que-preparamos-p1.svg',
  './partituras/a-mesa-santa-que-preparamos.pdf',
  './partituras/uma-vela-acendemos-neste-momento-p1.svg',
  './partituras/uma-vela-acendemos-neste-momento.pdf',
  './partituras/a-certeza-que-vive-em-mim-p1.svg',
  './partituras/a-certeza-que-vive-em-mim.pdf',
  './partituras/senhor-que-vindes-visitar-p1.svg',
  './partituras/senhor-que-vindes-visitar.pdf',
  './partituras/a-escolhida-p1.svg',
  './partituras/a-escolhida.pdf',
  './partituras/derrama-o-teu-amor-aqui-p1.svg',
  './partituras/derrama-o-teu-amor-aqui.pdf',
  './partituras/doa-a-tua-vida-p1.svg',
  './partituras/doa-a-tua-vida.pdf',
  './partituras/santo-tradicional-p1.svg',
  './partituras/santo-tradicional.pdf',
  './partituras/conheco-um-coracao-p1.svg',
  './partituras/conheco-um-coracao.pdf',
  './partituras/o-meu-lugar-e-o-ceu-p1.svg',
  './partituras/o-meu-lugar-e-o-ceu.pdf',
  './partituras/aleluia-eis-a-serva-do-senhor-p1.svg',
  './partituras/aleluia-eis-a-serva-do-senhor.pdf',
  './partituras/amem-p1.svg',
  './partituras/amem.pdf',
  './partituras/estar-em-tuas-maos-p1.svg',
  './partituras/estar-em-tuas-maos.pdf',
  './partituras/santo-de-felipe-p1.svg',
  './partituras/santo-de-felipe.pdf',
  './partituras/hino-da-infancia-missionaria-p1.svg',
  './partituras/hino-da-infancia-missionaria.pdf',
  './partituras/ouve-se-na-terra-o-grito-p1.svg',
  './partituras/ouve-se-na-terra-o-grito.pdf',
  './partituras/hino-de-nossa-senhora-p1.svg',
  './partituras/hino-de-nossa-senhora.pdf',
  './partituras/augusta-rainha-p1.svg',
  './partituras/augusta-rainha.pdf',
  './partituras/aonde-iremos-nos-p1.svg',
  './partituras/aonde-iremos-nos.pdf',
  './partituras/regaco-acolhedor-p1.svg',
  './partituras/regaco-acolhedor.pdf',
  './partituras/paisagem-p1.svg',
  './partituras/paisagem.pdf',
  './partituras/salmo-17-p1.svg',
  './partituras/salmo-17.pdf',
  './partituras/ouco-uma-voz-la-no-deserto-p1.svg',
  './partituras/ouco-uma-voz-la-no-deserto.pdf',
  './partituras/99-ovelhas-p1.svg',
  './partituras/99-ovelhas.pdf',
  './partituras/pescador-de-homens-p1.svg',
  './partituras/pescador-de-homens.pdf',
  './partituras/muito-suspira-por-ti-p1.svg',
  './partituras/muito-suspira-por-ti.pdf',
  './partituras/salve-maria-p1.svg',
  './partituras/salve-maria.pdf',
  './partituras/nao-ha-outro-alem-de-ti-p1.svg',
  './partituras/nao-ha-outro-alem-de-ti.pdf',
  './partituras/a-nossa-oferta-apresentamos-p1.svg',
  './partituras/a-nossa-oferta-apresentamos.pdf',
  './partituras/bem-aventurados-coracao-de-pobre-p1.svg',
  './partituras/bem-aventurados-coracao-de-pobre.pdf',
  './partituras/te-buscar-p1.svg',
  './partituras/te-buscar.pdf'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const requestUrl = new URL(request.url);

  // Network-only for Vercel API endpoints (auth, sync, users, push)
  if (requestUrl.pathname.includes('/api/') || requestUrl.hostname.endsWith('turso.io')) {
    event.respondWith(fetch(request));
    return;
  }

  // Leave third-party requests (Google Drive, YouTube, etc.) to the browser
  if (requestUrl.origin !== self.location.origin) return;

  // Network-first for the app shell: updates arrive automatically when online,
  // and the cached copy keeps the app working offline.
  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response && response.ok) {
          const cacheCopy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, cacheCopy));
        }
        return response;
      })
      .catch(() => caches.match(request).then((cachedResponse) => {
        if (cachedResponse) return cachedResponse;
        if (request.mode === 'navigate') return caches.match('./index.html');
        return Response.error();
      }))
  );
});

self.addEventListener('push', (event) => {
  let data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch (e) {
    data = {
      title: 'Novo acesso no Cifras Liturgia',
      body: event.data ? event.data.text() : 'Um usuário entrou no sistema.'
    };
  }

  const title = data.title || 'Novo acesso no Cifras Liturgia';
  const options = {
    body: data.body || 'Um usuário entrou no sistema.',
    icon: './icon-192.png',
    badge: './icon-192.png',
    tag: data.tag || 'adm-login',
    renotify: true,
    vibrate: [200, 100, 200],
    data: { url: data.url || './' }
  };

  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl = (event.notification.data && event.notification.data.url) || './';
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientsArr) => {
      for (const client of clientsArr) {
        if ('focus' in client) {
          return client.focus();
        }
      }
      if (self.clients.openWindow) {
        return self.clients.openWindow(targetUrl);
      }
    })
  );
});
