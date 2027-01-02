'use client';
import {useEffect,useRef,useState} from 'react';
import {Bell,BellRing} from 'lucide-react';
import {notificationKey,saveDevice} from '@/app/actions/notifications';

export default function Notifications(){
  const [enabled,on]=useState(false),[busy,wait]=useState(true),[info,say]=useState('');
  const [support,available]=useState(true);
  const reg=useRef<ServiceWorkerRegistration|null>(null);
  const key=useRef('');
  const blocked='Bildirim izni kapalı. Cihaz veya tarayıcı ayarlarından bu siteye izin verin.';
  const retry='Bildirim ayarı kaydedilemedi. Bağlantınızı kontrol edip tekrar deneyin.';
  async function setup(){
    const ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
    if(ios&&!matchMedia('(display-mode: standalone)').matches&&!(navigator as Navigator & {standalone?:boolean}).standalone){
      available(false);say('Safari’de Paylaş → Ana Ekrana Ekle’yi seçin. CRM’i ana ekrandan açın.');wait(false);return;
    }
    if(!('serviceWorker' in navigator)||!('PushManager' in window)||!('Notification' in window)){
      available(false);say('Bu tarayıcı bildirimleri desteklemiyor.');wait(false);return;
    }
    try{
      await navigator.serviceWorker.register('/crm-worker.js',{scope:'/admin/'});
      reg.current=await navigator.serviceWorker.ready;
      key.current=await notificationKey();
      const sub=await reg.current.pushManager.getSubscription();
      if(Notification.permission==='denied')say(blocked);
      else if(sub&&Notification.permission==='granted'){
        if(!await saveDevice(sub.endpoint,true))throw Error();
        on(true);
      }
    }catch{say(retry)}finally{wait(false)}
  }
  useEffect(()=>{void setup()},[]);
  async function toggle(){
    if(busy)return;
    wait(true);say('');
    try{
      if(!reg.current||!key.current){await setup();return}
      if(!enabled){
        const permission=await Notification.requestPermission();
        if(permission!=='granted'){say(permission==='denied'?blocked:'Bildirim izni verilmedi.');return}
        const manager=reg.current.pushManager;
        const binary=atob(key.current.replace(/-/g,'+').replace(/_/g,'/'));
        const sub=await manager.getSubscription()||await manager.subscribe({
          userVisibleOnly:true,applicationServerKey:Uint8Array.from(binary,c=>c.charCodeAt(0))
        });
        if(!await saveDevice(sub.endpoint,true)){await sub.unsubscribe();throw Error()}
        on(true);say('Bu cihazda yeni form bildirimleri açık.');
      }else{
        const sub=await reg.current.pushManager.getSubscription();
        if(sub){
          if(!await saveDevice(sub.endpoint,false))throw Error();
          await sub.unsubscribe();
        }
        on(false);say('Bu cihazda bildirimler kapatıldı.');
      }
    }catch{say(Notification.permission==='denied'?blocked:retry)}finally{wait(false)}
  }
  async function test(){
    try{
      await reg.current?.showNotification('Kılınç CRM · Test',{body:'Bu cihazda bildirimler görüntülenebiliyor.',icon:'/crm-icon/192'});
      say('Cihaz testi yapıldı. CRM’e form eklenmedi.');
    }catch{say('Test bildirimi gösterilemedi. Bildirim izinlerini kontrol edin.')}
  }
  return <div className="my-3 flex flex-wrap items-center gap-x-3 rounded-2xl border border-slate-200 bg-white px-3 py-1">
    <div className="mr-auto flex items-center gap-2 font-semibold">
      {enabled?<BellRing className="text-emerald-700" size={18}/>:<Bell size={18}/>}
      Form bildirimleri
    </div>
    {enabled&&<button type="button" disabled={busy} onClick={test}>Test et</button>}
    {support&&<button type="button" className={enabled?'text-emerald-700':'primary'} aria-pressed={enabled}
      onClick={toggle} disabled={busy}>{busy?'Bekleyin…':enabled?'Açık · Kapat':'Bildirimleri aç'}</button>}
    {info&&<div role="status" className="w-full text-xs">{info}</div>}
  </div>
}
