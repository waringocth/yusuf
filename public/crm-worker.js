// Keep private records and authenticated responses out of offline storage.
self.addEventListener('fetch',event=>{
  const u=new URL(event.request.url);
  if(event.request.mode==='navigate'&&u.origin===self.location.origin&&u.pathname.startsWith('/admin/')){
    event.respondWith(fetch(event.request).catch(()=>new Response(
      '<html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><body style="font:18px system-ui;padding:2rem;color:#0c2c40"><h2>Kılınç CRM</h2>İnternet bağlantınızı kontrol edin.<p><a href="/admin/talepler">Yeniden dene</a></p></body></html>',
      {headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}})));
  }
});