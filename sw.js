// Keep protected pages and Firebase traffic on the network. Only a generic
// connection notice is shown when the application's start URL cannot load.
self.addEventListener('fetch', event => {
  const {request} = event;
  const url = new URL(request.url);
  if (request.mode !== 'navigate' || url.origin !== self.location.origin || url.href.split('?')[0] !== self.registration.scope) return;
  event.respondWith(fetch(request).catch(() => new Response(
    '<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>MOD Vivienda</title><style>body{font:1.1rem/1.6 system-ui;background:#e5eaf4;color:#203652;margin:12vh auto;padding:24px;max-width:28rem}a{color:#274f99}</style><h1>Sin conexión</h1><p>Conéctate a internet para abrir tus viviendas y registrar cambios.</p><a href="./">Volver a intentar</a></html>',
    {headers: {'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store'}}
  )));
});
