'use strict';
/* 알림을 받아 보여 주고 아이콘의 숫자를 올림 */
const KV='sc-kv';
const get=async k=>{const r=await (await caches.open(KV)).match('/_'+k);return r?r.text():''};
const put=async(k,v)=>(await caches.open(KV)).put('/_'+k,new Response(String(v)));
const mark=n=>{try{return n>0?self.navigator.setAppBadge(n):self.navigator.clearAppBadge()}catch(e){}};
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>e.waitUntil((async()=>{
  let m={};try{m=e.data.json()}catch(x){}
  const n=m.g==='test'?+(await get('n'))||0:(+(await get('n'))||0)+1;await put('n',n);
  await Promise.all([self.registration.showNotification(m.t||'스프링캠프',{body:m.b||'새 글이 있어요',tag:m.g||'sc',renotify:true,icon:'icon-192.png',data:{u:m.u||''}}),mark(n)]);
})()));
self.addEventListener('message',e=>{const d=e.data||{};if(typeof d.n==='number')e.waitUntil((async()=>{await put('n',d.n);await mark(d.n);if(!d.n)for(const x of await self.registration.getNotifications())x.close()})())});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=String((e.notification.data||{}).u||'').replace(/[^\w-]/g,'');e.waitUntil((async()=>{const cs=await self.clients.matchAll({type:'window',includeUncontrolled:true});if(cs.length){cs[0].postMessage({go:u});return cs[0].focus()}return self.clients.openWindow('./'+(u?'#go='+u:''))})())});
