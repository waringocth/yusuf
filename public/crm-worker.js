// Keep private records and authenticated responses out of offline storage.
self.addEventListener('fetch',event=>{
  const u=new URL(event.request.url);
  if(event.request.mode==='navigate'&&u.origin===self.location.origin&&u.pathname.startsWith('/admin/')){
    event.respondWith(fetch(event.request).catch(()=>new Response(
      '<html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><body style="font:18px system-ui;padding:2rem;color:#0c2c40"><h2>Kılınç CRM</h2>İnternet bağlantınızı kontrol edin.<p><a href="/admin/talepler">Yeniden dene</a></p></body></html>',
      {headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}})));
  }
});
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('push',event=>{
  event.waitUntil(Promise.all([
    self.registration.showNotification('Kılınç CRM · Yeni form',{
      body:'Yeni bir bilgi talebi geldi. Görmek için dokunun.',
      icon:'/crm-icon/192',badge:'/favicon-96.png'
    }),
    self.clients.matchAll({type:'window'}).then(windows=>{
      for(const w of windows)w.postMessage({type:'crm:form'});
    })
  ]));
});
self.addEventListener('notificationclick',event=>{
  event.notification.close();
  event.waitUntil((async()=>{
    const windows=await self.clients.matchAll({type:'window'});
    const app=windows.find(w=>new URL(w.url).pathname==='/admin/talepler');
    if(app){await app.focus();app.postMessage({type:'crm:open'})}
    else await self.clients.openWindow('/admin/talepler');
  })());
});
