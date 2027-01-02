'use client';

import { useEffect, useState, useRef } from 'react';
import { Phone, MessageCircle, RefreshCw, X, Plus, Search, LogOut, CalendarClock, Check, Users, ArrowUpRight } from 'lucide-react';
import { listLeads, saveLead, moveLead } from '@/app/actions/crm';
import { logout } from '@/app/actions/auth';
import { campaignName, type Entry, type Stage, phoneDigits, stages, channels, programs } from '@/lib/crm';
import {Accounts,Trash,Reports,type Me} from './Tools';
import Ads from './Ads';
import Notifications from './Notifications';
import './crm.css';

const zone='Europe/Istanbul';
const day=(d:string)=>new Date(d).toLocaleDateString('sv-SE',{timeZone:zone});
const stamp=(d:string)=>new Date(d).toLocaleString('tr-TR',{day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit',timeZone:zone});
const local=(d:string)=>day(d)+'T'+new Date(d).toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit',timeZone:zone});
const blank:Entry={id:0,name:'',phone:'',email:null,message:null,program:'Ramazan',channel:'Telefon',stage:'NEW',notes:null,guests:null,owner:null,campaign:null,followUp:null,updatedAt:'',createdAt:''};
const simple=(s:string)=>s.toLocaleLowerCase('tr').replaceAll('ı','i').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const due=(r:Entry,now:number)=>!!r.followUp && Date.parse(r.followUp)<=now;
const choices=Object.entries(stages);
const metrics=[['ALL','Toplam'],['NEW','Yeni'],['DUE','Arama zamanı'],['HOT','Potansiyel'],['DEPOSIT','Kapora'],['BOOKED','Kesin kayıt']];
function merge(rows:Entry[],next:Entry[]){
  const m=new Map(rows.map(r=>[r.id,r]));
  for(const r of next)if(!m.has(r.id)||m.get(r.id)!.updatedAt<=r.updatedAt)m.set(r.id,r);
  return Array.from(m.values()).sort((a,b)=>b.id-a.id);
}
function Options({values}:{values:string[]}){return values.map(x=><option key={x}>{x}</option>)}
function Contact({row}:{row:Entry}){
  const phone=phoneDigits(row.phone);
  if(!/^[1-9]\d{7,14}$/.test(phone))return null;
  return <div className="ct"><a href={'tel:+'+phone}><Phone size={16}/>Ara</a>
    <a className="wa" href={'https://wa.me/'+phone} target="_blank" rel="noreferrer"><MessageCircle size={17}/>WhatsApp</a></div>
}
export default function Crm({initial,me}:{me:Me,initial:{rows:Entry[],more:boolean}}){
  const [tab,go]=useState(me.otp&&!me.username?'Ekip':'Talepler');
  const [rows,setRows]=useState(initial.rows),[more,setMore]=useState(initial.more);
  const [q,search]=useState(''),[stage,filter]=useState('ALL'),[tour,setTour]=useState(''),[period,setPeriod]=useState(0),[source,setSource]=useState('');
  const [edit,open]=useState<Entry|null>(null),[busy,setBusy]=useState(false),[error,fail]=useState(''),[notice,notify]=useState(''),[now,tick]=useState(0);
  const [loading,spin]=useState(false);
  const lock=useRef(false);
  const dialog=useRef<HTMLDialogElement>(null);
  const cursor=useRef(initial.rows.reduce((t,r)=>r.updatedAt>t?r.updatedAt:t,''));
  const oldest=useRef(initial.rows.at(-1)?.id);
  async function refresh(older=false){
    if(lock.current)return;
    lock.current=true;spin(true);
    try{
      const result=await listLeads(older?oldest.current:undefined,older?undefined:cursor.current||undefined);
      if(older){oldest.current=result.rows.at(-1)?.id;setMore(result.more)}
      else for(const r of result.rows)if(r.updatedAt>cursor.current)cursor.current=r.updatedAt;
      if(!older&&!oldest.current){oldest.current=result.rows.at(-1)?.id;setMore(result.more)}
      setRows(old=>merge(old,result.rows).filter(r=>!result.removed.includes(r.id)));tick(Date.now());notify('');
    }catch{notify('Yenileme başarısız. Bağlantınızı kontrol edin veya tekrar giriş yapın.')}
    finally{lock.current=false;spin(false)}
  }
  useEffect(()=>{
    tick(Date.now());
    const check=()=>{if(!document.hidden)void refresh()};
    const pushed=(e:MessageEvent)=>{
      if(e.data?.type==='crm:open'){go('Talepler');reset()}
      if(e.data?.type==='crm:form'||e.data?.type==='crm:open')check();
    };
    navigator.serviceWorker?.addEventListener('message',pushed);
    const id=setInterval(check,30000);
    document.addEventListener('visibilitychange',check);
    return ()=>{navigator.serviceWorker?.removeEventListener('message',pushed);clearInterval(id);document.removeEventListener('visibilitychange',check)};
  },[]);
  useEffect(()=>{if(edit)dialog.current?.showModal();else dialog.current?.close()},[!!edit]);
  function select(r:Entry){fail('');open({...r})}
  function change(next:Partial<Entry>){open(r=>r&&{...r,...next})}
  async function save(){
    if(!edit||busy)return;
    fail('');setBusy(true);
    try{
      const result=await saveLead(edit);
      if(!result.row){fail(result.error||'Kayıt yapılamadı.');return}
      setRows(old=>merge(old,[result.row]));open(null);notify('Kaydedildi');
      if(!edit.id){filter('ALL');search('');setTour('');setSource('');setPeriod(0)}
    }catch{fail('Kaydedilemedi. Oturumunuzu ve bağlantınızı kontrol edin.')}
    finally{setBusy(false)}
  }
  async function remove(){
    if(!edit||!edit.id||busy||!confirm(edit.name+' adlı kişinin formu çöp kutusuna taşınsın mı?'))return;
    setBusy(true);
    try{
      if(!await moveLead(edit.id,edit.updatedAt)){fail('Bu kayıt değişti. Listeyi yenileyin.');return}
      setRows(old=>old.filter(r=>r.id!==edit.id));open(null);
    }catch{fail('Form silinemedi.')}finally{setBusy(false)}
  }
  const first=period?day(new Date(now-(period-1)*86400000).toISOString()):'';
  const subset=rows.filter(r=>(!first||day(r.createdAt)>=first)&&(!tour||(tour==='Ramazan'?r.program.startsWith(tour):r.program===tour))&&(!source||r.channel===source)&&(!q||simple([r.name,r.phone,phoneDigits(r.phone),r.email,r.message,r.notes,campaignName(r),r.utmSource,r.utmMedium,r.campaign,r.owner,r.keyword,r.campaignId,r.adGroupId,r.adContent,r.gclid,r.landingPath].join(' ')).includes(simple(q.trim()))));
  const match=(r:Entry,key:string)=>key==='ALL'?r.stage!=='TEST':key==='DUE'?due(r,now):r.stage===key;
  const list=subset.filter(r=>match(r,stage));
  if(tab==='Takip')list.splice(0,list.length,...subset.filter(r=>r.followUp&&r.stage!=='TEST').sort((a,b)=>a.followUp!.localeCompare(b.followUp!)));
  if(stage==='DUE')list.sort((a,b)=>a.followUp!.localeCompare(b.followUp!));
  const reset=()=>{search('');filter('ALL');setPeriod(0);setTour('');setSource('')};
  return <div className="kcrm">
    <header><div><a href="/crm" className="identity">KILINÇ <span>TURİZM</span></a>
      <nav><span>{me.username||'Yönetici'}</span>{me.manager&&<a href="/admin">Yönetim <ArrowUpRight size={15}/></a>}
      <button aria-label="Çıkış yap" onClick={async()=>{await logout();window.location.replace('/admin/login')}}><LogOut size={18}/></button></nav>
    </div></header>
    <main>
    <Notifications/>
    <div className="tabs">{['Talepler','Takip','Raporlar',...(me.manager?['Google Ads','Ekip','Çöp kutusu']:[])].map(t=><button key={t} aria-pressed={tab===t} onClick={()=>{go(t);reset();if(t==='Takip')setPeriod(0)}}>{t}</button>)}</div>
    {tab==='Google Ads'&&me.manager?<Ads/>:tab==='Ekip'&&me.manager?<Accounts me={me}/>:tab==='Çöp kutusu'&&me.manager?<Trash reload={()=>void refresh()}/>:<>
    <div className="bar"><h1>{tab==='Takip'?'Arama takvimi':tab==='Raporlar'?'Talep analizi':'Müşteri takibi'}</h1>
    <button onClick={()=>void refresh()} aria-label="Yenile" disabled={loading}><RefreshCw className={loading?'animate-spin':''} size={17}/></button>
    <button className="primary" onClick={()=>select(blank)}><Plus size={18}/>Yeni kayıt</button></div>
    {tab!=='Takip'&&<div className="metrics">{metrics.map(([key,title])=><button key={key} className={stage===key?'selected':''} onClick={()=>filter(key)}><span>{title}</span><b>{subset.filter(r=>match(r,key)).length}</b></button>)}</div>}
    <section className="filters">
      <label className="query"><Search size={17}/><input aria-label="Talep ara" placeholder="Ad, telefon, kampanya, kelime veya not" value={q} onChange={e=>search(e.target.value)}/></label>
      <select aria-label="Program" value={tour} onChange={e=>setTour(e.target.value)}><option value="">Tüm programlar</option><Options values={['Ramazan',...programs.filter(x=>x!=='Ramazan')]}/></select>
      <select disabled={tab==='Takip'} aria-label="Durum" value={stage} onChange={e=>filter(e.target.value)}><option value="ALL">Tüm durumlar</option><option value="DUE">Arama zamanı</option>{choices.map(([k,t])=><option value={k} key={k}>{t}</option>)}</select>
      <select aria-label="Kanal" value={source} onChange={e=>setSource(e.target.value)}><option value="">Tüm kanallar</option><Options values={channels}/></select>
      <select aria-label="Başvuru tarihi" value={period} onChange={e=>setPeriod(+e.target.value)}><option value={0}>Tüm tarihler</option><option value={1}>Bugün</option><option value={7}>Son 7 gün</option><option value={30}>Son 30 gün</option></select>
    </section>
    <div className="summary"><span>{list.length} talep {more?'· Yalnız yüklenen kayıtlar':''}</span><button onClick={reset}>Filtreleri sıfırla</button></div>
    {notice&&<p role="status">{notice} {notice!=='Kaydedildi'&&<a href="/admin/login">Giriş yap</a>}</p>}
    {tab==='Raporlar'?<Reports rows={list} manager={me.manager}/>:<section className="records">{list.map(r=><article key={r.id}>
      <button className="record" onClick={()=>select(r)}>
        <span className="person"><b>{r.name}</b><span>{r.phone}</span></span>
        <span className="details"><b>{r.program}</b><span>{r.channel}{(r.campaign||r.campaignId||r.gclid)?' · '+campaignName(r):''}{r.keyword?' · '+r.keyword:''} · {stamp(r.createdAt)}</span></span>
        <span className="state"><span className={'badge b'+r.stage}>{stages[r.stage]}</span>{r.guests&&<small><Users size={13}/>{r.guests} kişi</small>}</span>
        {r.followUp&&<span className={due(r,now)?'alarm late':'alarm'}><CalendarClock size={15}/>{stamp(r.followUp)}</span>}
        {(r.notes||r.message)&&<span className="excerpt">{r.notes||r.message}</span>}
      </button>
      <div className="actions"><Contact row={r}/><button onClick={()=>select(r)}>Düzenle</button></div>
    </article>)}
    {!list.length&&<div className="empty">{tab==='Takip'?'Planlanmış arama yok. Bir talepte tekrar arama tarihi belirleyin.':'Bu seçimde talep bulunamadı.'}</div>}</section>}
    {more&&<button className="older" disabled={loading} onClick={()=>void refresh(true)}>Eski kayıtları yükle</button>}
    </>}
    <footer>Türkiye saati · Açıkken 30 saniyede bir yenilenir · Test kayıtları ayrı listelenir</footer>
    </main>
    <dialog ref={dialog} onCancel={e=>{e.preventDefault();if(!busy)open(null)}} aria-label="Müşteri kaydı">
    {edit&&<form onSubmit={e=>{e.preventDefault();void save()}}>
      <div className="bar"><h2>{edit.id?'Talep #'+edit.id:'Yeni kayıt'}</h2><button type="button" disabled={busy} aria-label="Kapat" onClick={()=>open(null)}><X size={20}/></button></div>
      {edit.id>0&&<><Contact row={edit}/><p className="message" style={{overflowWrap:"anywhere"}}>{[edit.email,edit.message,edit.campaign&&'Kampanya · '+edit.campaign,
        (edit.utmSource||edit.utmMedium)&&'Kaynak · '+[edit.utmSource,edit.utmMedium].filter(Boolean).join(' / '),
        edit.campaignId&&'Kampanya kimliği · '+edit.campaignId,
        edit.adGroupId&&'Reklam grubu kimliği · '+edit.adGroupId,
        edit.adContent&&'İçerik · '+edit.adContent,
        edit.keyword&&'Eşleşen anahtar kelime · '+edit.keyword,
        edit.device&&'Cihaz · '+(edit.device==='m'?'Mobil':edit.device==='t'?'Tablet':'Bilgisayar'),
        edit.landingPath&&'Açılış sayfası · '+edit.landingPath,
        edit.gclid&&'GCLID · '+edit.gclid].filter(Boolean).join('\n')||'Mesaj yok'}</p></>}
      <div className="fields">
      <label>Ad soyad<input required maxLength={180} value={edit.name} onChange={e=>change({name:e.target.value})}/></label>
      <label>Telefon<input type="tel" required maxLength={50} value={edit.phone} onChange={e=>change({phone:e.target.value})}/></label>
      <label className="wide">Program<select value={edit.program} onChange={e=>change({program:e.target.value})}><Options values={programs}/></select></label>
      <label>Kanal<select disabled={!!edit.id} value={edit.channel} onChange={e=>change({channel:e.target.value})}><Options values={edit.id?channels:channels.slice(1)}/></select></label>
      <label>Kişi sayısı<input type="number" min={1} max={999} value={edit.guests??''} onChange={e=>change({guests:e.target.value?+e.target.value:null})}/></label>
      <label className="wide">Durum<select value={edit.stage} onChange={e=>change({stage:e.target.value as Stage,followUp:null})}>{choices.map(([k,t])=><option key={k} value={k}>{t}</option>)}</select></label>
      {!['BOOKED','CLOSED','TEST'].includes(edit.stage)&&<label className="wide">Tekrar arama · Türkiye saati<input type="datetime-local" required={edit.stage==='FOLLOW'} value={edit.followUp?local(edit.followUp):''} onChange={e=>change({followUp:e.target.value?new Date(e.target.value+':00+03:00').toISOString():null})}/></label>}
      {!['BOOKED','CLOSED','TEST'].includes(edit.stage)&&<div className="wide"><button type="button" className="older" onClick={()=>change({stage:'FOLLOW',followUp:new Date(Date.now()+1800000).toISOString()})}>30 dk sonra ara</button><button type="button" onClick={()=>change({stage:'FOLLOW',followUp:new Date(Date.now()+86400000).toISOString()})}>Yarın aynı saat</button></div>}
      {(edit.stage==='DEPOSIT'||edit.stage==='BOOKED'||edit.depositAt||edit.bookedAt)&&<>
        <label>Kapora (USD)<input type="number" min="1" max="10000000" step="1" inputMode="numeric" value={edit.depositUsd??''} onChange={e=>change({depositUsd:e.target.value?Number(e.target.value):null})}/>
          {edit.depositAt&&<small>{stamp(edit.depositAt)}</small>}</label>
        <label>Toplam satış (USD)<input type="number" min="1" max="10000000" step="1" inputMode="numeric" value={edit.saleUsd??''} onChange={e=>change({saleUsd:e.target.value?Number(e.target.value):null})}/>
          {edit.bookedAt&&<small>{stamp(edit.bookedAt)}</small>}</label>
        <small className="wide">Toplam satışa kaporayı dahil edin. İlk durum değişikliği işlem tarihi olarak kaydedilir.</small>
      </>}
      <label className="wide">Görüşme notları<textarea rows={4} maxLength={6000} value={edit.notes||''} onChange={e=>change({notes:e.target.value})}/></label></div>
      {edit.owner&&<small>Son düzenleme · {edit.owner} · {stamp(edit.updatedAt)}</small>}
      {me.manager&&edit.id>0&&<button type="button" className="danger" disabled={busy} onClick={()=>void remove()}>Formu sil</button>}
      {error&&<p role="alert">{error}</p>}<button className="primary save" disabled={busy}><Check size={17}/>{busy?'Kaydediliyor…':'Kaydet'}</button>
    </form>}
    </dialog>
  </div>
}
