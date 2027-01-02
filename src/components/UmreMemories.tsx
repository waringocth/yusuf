'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, Play, X } from 'lucide-react';
import { whatsappUrl } from '@/data/contact';
import WhatsAppLogo from './WhatsAppLogo';
import { videoEvent } from '@/lib/inquiryTracking';
import media from '@/data/umre-media.json';
import './umre-memories.css';

type Frame = { src:string; preview:string; video?:boolean };
const photos:Frame[]=media.photos;
const clips:Frame[]=media.videos;
const portrait:string=media.portrait;

export function Guide({contact,compact=false}:{contact?:string;compact?:boolean}){
  if(!portrait)return null;
  return <section className={'guide-card'+(compact?' guide-home':'')} aria-label="Umre rehberimiz">
    <img loading="lazy" decoding="async" src={portrait} alt="Umre rehberi Nejmettin Kılınç" width={540} height={640}/>
    <div>
      <span className="memory-label">UMRE REHBERİNİZ</span>
      <h2 className="card-title text-2xl sm:text-3xl">Nejmettin Kılınç</h2>
      <p>Kılınç Turizm’in 33 yıllık tecrübesiyle, Mekke ve Medine’deki ziyaretlerinizde Nejmettin Kılınç size rehberlik ediyor.</p>
      <div className="guide-links">
        <a href={contact||whatsappUrl+'?text='+encodeURIComponent('Merhaba, 2027 umre programlarınız hakkında bilgi alabilir miyim?')} target="_blank" rel="noopener noreferrer"><WhatsAppLogo size={19}/>WhatsApp’tan bilgi alın</a>
        <a href="https://www.instagram.com/necmeddin_klnc1/" target="_blank" rel="noopener noreferrer">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="2" y="2" width="20" height="20" rx="6" />
            <circle cx="12" cy="12" r="4.7" />
            <circle cx="18.1" cy="5.9" r="1.25" fill="currentColor" stroke="none" />
          </svg>
          Instagram profili ↗
        </a>
      </div>
    </div>
  </section>
}

export function Memories({compact=false}:{compact?:boolean}){
  const [all,expand]=useState(false);
  const [index,show]=useState<number|null>(null);
  const dialog=useRef<HTMLDialogElement>(null);
  const limit=compact?4:8;
  const items=[...clips.slice(0,1),...photos.slice(0,limit),...clips.slice(1),...photos.slice(limit)];
  const count=Math.min(limit,photos.length)+Math.min(1,clips.length);
  const visible=all?items:items.slice(0,count);
  const current=index===null?null:items[index];
  const move=(step:number)=>show(i=>i===null?null:(i+step+items.length)%items.length);
  useEffect(()=>{
    if(index===null)return;
    const el=dialog.current;
    if(!el?.open)el?.showModal();
    const prev=document.body.style.overflow;
    document.body.style.overflow='hidden';
    return ()=>{document.body.style.overflow=prev};
  },[index]);
  if(!items.length)return null;
  return <section className="memories" aria-label="Önceki kafilelerimiz">
    <span className="memory-label">ÖNCEKİ KAFİLELERİMİZ</span>
    <h2 className="card-title text-2xl sm:text-3xl">Misafirlerimizle Kutsal Topraklarda</h2>
    <div className={'memory-grid'+(all?' expanded':'')+(compact?' compact':'')}>
      {visible.map((item,i)=><button type="button" key={item.src} onClick={()=>show(i)}
        aria-label={(item.video?'Kafile videosunu oynat':'Kafile fotoğrafını büyüt')+' · '+(i+1)}>
        <img loading="lazy" decoding="async" alt="" src={item.preview} width={640} height={480}/>
        {item.video?<span className="memory-play"><Play size={22} fill="currentColor"/> Videoyu izle</span>:<Expand size={18}/>}
      </button>)}
    </div>
    {items.length>count&&<button type="button" className="memory-more" aria-expanded={all} onClick={()=>expand(!all)}>{all?'Daha az göster':'Tümünü görüntüle ('+items.length+')'}</button>}
    <dialog ref={dialog} aria-label="Kafile galerisi" onClose={()=>show(null)}
      onKeyDown={e=>{if(e.target instanceof HTMLVideoElement)return;if(e.key==='ArrowLeft')move(-1);if(e.key==='ArrowRight')move(1)}}
      onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close()}}>
      {current&&index!==null&&<>
        <div className="memory-controls">
          <span>Önceki kafilelerimiz</span>
          <button type="button" aria-label="Kapat" onClick={()=>dialog.current?.close()}><X/></button>
        </div>
        {current.video?<video key={current.src}
          onPlaying={e=>videoEvent(e.currentTarget,'playing','kafile_'+(clips.indexOf(current)+1))}
          onTimeUpdate={e=>videoEvent(e.currentTarget,'progress','kafile_'+(clips.indexOf(current)+1))}
          onEnded={e=>videoEvent(e.currentTarget,'ended','kafile_'+(clips.indexOf(current)+1))} src={current.src} poster={current.preview} playsInline controls autoPlay preload="none"/>:
          <img src={current.src} alt={'Kılınç Turizm umre kafilesi · '+(index+1)}/>}
        <div className="memory-controls">
          <button type="button" disabled={items.length===1} aria-label="Önceki" onClick={()=>move(-1)}><ChevronLeft/></button>
          <span>{index+1} / {items.length}</span>
          <button type="button" disabled={items.length===1} aria-label="Sonraki" onClick={()=>move(1)}><ChevronRight/></button>
        </div>
      </>}
    </dialog>
  </section>
}

export function HomeMemories(){
  if(!portrait&&!photos.length&&!clips.length)return null;
  return <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10"><Guide compact/><Memories compact/></div>
}
