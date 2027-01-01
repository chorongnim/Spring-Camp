'use strict';
/* 구글에 올린 앱을 이 주소 안에서 염. 이름과 자료는 여기에 없음 */
const APP='https://script.google.com/a/~/macros/s/AKfycbxEpf19aJD_HL1EaC3fjTb5G3oIeF4ghEIiqcGe-ICliaXVAu_6u0ClYnR2k20p6yXy/exec';
const $=i=>document.getElementById(i),f=$('f'),ua=navigator.userAgent,iOS=/iPhone|iPad|iPod/i.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1),and=/Android/i.test(ua),kk=/KAKAOTALK/i.test(ua);
const own=()=>navigator.standalone===true||matchMedia('(display-mode: standalone)').matches;
const kv=()=>{const o={};try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith('sc_'))o[k]=localStorage.getItem(k)}}catch(e){}return o};
let src=null,org='',reg=null,vk='',go='',inst=null,shown=0;
const say=m=>{if(src)try{src.postMessage({sc:1,...m},org)}catch(e){}};
const can=()=>'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window;
const perm=()=>can()?Notification.permission:'no';
const open=()=>{if(!f.src){f.src=APP+'?w=1';setTimeout(()=>{if(!src)$('wt').textContent='늦어지고 있어요. 인터넷을 확인하고 앱을 다시 열어 주세요'},20000)}};
/* 안쪽 앱이 맞는지: 내가 연 틀의 안쪽이고 구글 주소일 때만 */
const inside=w=>{for(let i=0;w&&i<6;i++){if(w===f.contentWindow)return true;if(w===w.parent)return false;w=w.parent}return false};
addEventListener('message',e=>{const d=e.data;if(!d||d.sc!==1||!/^https:\/\/[a-z0-9-]+\.googleusercontent\.com$/.test(e.origin)||!inside(e.source))return;
  if(d.f==='hi'){src=e.source;org=e.origin;f.classList.add('on');$('w').hidden=true;say({f:'hi',kv:kv(),own:own(),perm:perm()});if(go){say({f:'go',u:go});go=''}}
  else if(e.source!==src)return;
  else if(d.f==='set'&&/^sc_\w{1,30}$/.test(d.k)){try{if(d.v==null||d.v==='')localStorage.removeItem(d.k);else localStorage.setItem(d.k,String(d.v).slice(0,400000))}catch(x){}}
  else if(d.f==='n')badge(+d.n||0);
  else if(d.f==='in'){vk=String(d.vk||'');if(perm()==='granted')sub(0);else if(perm()==='default'&&(own()||!iOS)&&(d.ask||localStorage.getItem('sc_nq')!=='1'))$('n').hidden=false;else if(d.ask)help()}
  else if(d.f==='out'){vk='';badge(0);unsub()}
  else if(d.f==='reload'){src=null;f.src=APP+'?w=1&v='+Date.now().toString(36)}});
const badge=n=>{try{n>0?navigator.setAppBadge&&navigator.setAppBadge(n):navigator.clearAppBadge&&navigator.clearAppBadge()}catch(e){}if(reg&&reg.active)reg.active.postMessage({n})};
const b64=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''),raw=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')+'==='.slice((s.length+3)%4)),c=>c.charCodeAt(0));
const sub=async first=>{try{const r=await navigator.serviceWorker.ready,key=raw(vk);let s=await r.pushManager.getSubscription();if(s&&s.options.applicationServerKey&&b64(s.options.applicationServerKey)!==vk){await s.unsubscribe();s=null}if(!s)s=await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:key});say({f:'sub',first,s:{e:s.endpoint,k:b64(s.getKey('p256dh')),a:b64(s.getKey('auth'))}})}catch(e){console.warn(e);if(first)say({f:'subno',m:String(e&&e.message||e).slice(0,120)})}};
const unsub=async()=>{try{const s=await (await navigator.serviceWorker.ready).pushManager.getSubscription();s&&await s.unsubscribe()}catch(e){}};
$('n1').onclick=async()=>{const p=await Notification.requestPermission();$('n').hidden=true;if(p==='granted')sub(1);else{try{localStorage.setItem('sc_nq','1')}catch(e){}say({f:'subno',m:'deny'})}};
$('n0').onclick=()=>{$('n').hidden=true;try{localStorage.setItem('sc_nq','1')}catch(e){}};
const help=()=>{if(iOS&&!own()){page();return}say({f:'subno',m:perm()})};
/* 처음 온 휴대폰: 홈 화면에 넣는 법 */
const el=(t,x,c)=>{const e=document.createElement(t);if(x)e.textContent=x;if(c)e.className=c;return e};
const ol=xs=>{const o=el('ol');xs.forEach(x=>{const l=el('li');x.split('*').forEach((s,i)=>l.append(i%2?el('b',s):s));o.append(l)});return o};
const page=()=>{const s=$('s'),d=el('div','','in'),im=el('img');im.src='icon-192.png';im.alt='';d.append(im,el('h1','홈 화면에 넣기'));
  const close=el('button','그냥 열기','q');close.type='button';close.onclick=()=>{s.hidden=true;open()};
  if(kk){d.append(el('p','카카오톡 안에서는 아이콘을 만들 수 없어요. 아래를 눌러 '+(iOS?'Safari':'크롬')+'로 여세요.'));const a=el('a',(iOS?'Safari':'크롬')+'로 열기','b');a.href='kakaotalk://web/openExternal?url='+encodeURIComponent(location.origin+location.pathname);d.append(a,el('p','안 열리면 오른쪽 아래나 위의 단추에서 "다른 브라우저로 열기"를 누르세요.'))}
  else if(iOS){d.append(el('p','한 번만 하면 카톡처럼 아이콘으로 열고, 새 글 알림과 안 읽은 수를 볼 수 있어요.'),ol(['아래쪽의 *공유* 단추(네모에 위쪽 화살표)를 누르세요. 안 보이면 *점 세 개*를 먼저 누르세요.','*홈 화면에 추가*를 누르고 *추가*를 누르세요.','홈 화면에 생긴 *코끼리 아이콘*으로 여세요. 처음 한 번만 번호를 넣으면 돼요.','*알림 켜기*를 누르고 *허용*을 누르세요.']))}
  else{d.append(el('p','한 번만 하면 아이콘으로 열고, 새 글 알림을 받을 수 있어요.'));if(inst){const b=el('button','홈 화면에 넣기');b.type='button';b.onclick=async()=>{inst.prompt();await inst.userChoice;inst=null;s.hidden=true;open()};d.append(b)}else d.append(ol(['브라우저 메뉴(*점 세 개*나 *줄 세 개*)를 누르세요.','*홈 화면에 추가*나 *앱 설치*를 누르세요.','홈 화면의 *코끼리 아이콘*으로 여세요.']))}
  d.append(close);s.replaceChildren(d);s.hidden=false};
addEventListener('beforeinstallprompt',e=>{e.preventDefault();inst=e;if(!$('s').hidden&&!kk)page()});
const jump=u=>{u=String(u||'').replace(/[^\w-]/g,'');if(!u)return;if(src)say({f:'go',u});else go=u};
const hg=()=>{const m=/^#go=([\w-]{1,40})$/.exec(location.hash);if(m){history.replaceState(null,'',location.pathname);jump(m[1])}};hg();addEventListener('hashchange',hg);
if('serviceWorker' in navigator){navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready).then(r=>reg=r).catch(e=>console.warn(e));navigator.serviceWorker.addEventListener('message',e=>{if(e.data&&'go' in e.data)jump(e.data.go)})}
if(!own()&&(iOS||and))page();else open();
