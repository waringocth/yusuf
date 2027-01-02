import { useEffect, useRef } from 'react';

// Use the existing Google tag. Never include field values or send to Ads.
function analytics(name:string, params:Record<string,string|number>){
  if(location.pathname.startsWith('/admin'))return;
  try{
    const page=window as Window & {dataLayer?:unknown[]};
    function gtag(..._args:unknown[]){(page.dataLayer??=[]).push(arguments)}
    gtag('event',name,{...params,send_to:'G-W0410QK3QS'});
  }catch{/* Analytics must never interrupt the form or player. */}
}

export function useInquiryTracking(form_id:string){
  const state=useRef({started:false,pending:false});
  useEffect(()=>{
    function leave(){
      if(state.current.started&&!state.current.pending){
        state.current.started=false;
        analytics('form_abandon',{form_id});
      }
    }
    window.addEventListener('pagehide',leave);
    return ()=>{window.removeEventListener('pagehide',leave);leave()};
  },[form_id]);
  function start(){
    if(!state.current.started)analytics('inquiry_start',{form_id});
    state.current.started=true;
  }
  return {start,pending(){start();state.current.pending=true},
    settled(){state.current.pending=false},success(){state.current.started=false}};
}

const playback=new WeakMap<HTMLVideoElement,number>();
export function videoEvent(el:HTMLVideoElement,action:'playing'|'progress'|'ended',video_title:string){
  const last=playback.get(el);
  const data={video_title,video_provider:'html5'};
  if(action==='playing'&&last===undefined){
    playback.set(el,0);
    analytics('video_start',data);
  }else if(last!==undefined&&action==='ended'){
    playback.delete(el);
    analytics('video_complete',{...data,video_percent:100});
  }else if(last!==undefined&&action==='progress'&&el.duration>0&&!el.seeking&&!el.paused){
    const level=Math.min(75,Math.floor(el.currentTime/el.duration*4)*25);
    if(level>last){
      playback.set(el,level);
      analytics('video_progress',{...data,video_percent:level});
    }
  }
}

export function trackInquirySuccess() {
  const page = window as Window & { dataLayer?: Array<Record<string, unknown>> };
  try {
    (page.dataLayer ??= []).push({ event: 'kilinc_inquiry_success' });
  } catch {
    // Tracking errors must not change a successful submission into a failed one.
  }
}
