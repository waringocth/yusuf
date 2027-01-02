'use client';
import {useState,useEffect,useRef} from 'react';
import {team,toggleAccount,setLogin} from '@/app/actions/accounts';
import {moveLead,trashList} from '@/app/actions/crm';
import {type Entry,stages} from '@/lib/crm';

export type Me={username:string,email:string,manager:boolean,otp:boolean};
const date=(d:Date|null)=>d?d.toLocaleString('tr-TR',{timeZone:'Europe/Istanbul',dateStyle:'short',timeStyle:'short'}):'Henüz giriş yok';
export function Accounts({me}:{me:Me}){
 const [users,update]=useState<Awaited<ReturnType<typeof team>>>([]);
 const [target,pick]=useState<number|'new'|'self'>(me.otp?'self':'new');
 const [info,tell]=useState(''),[busy,wait]=useState(false);
 const current=users.find(u=>u.id===target);
 useEffect(()=>{team().then(update).catch(()=>tell('Liste alınamadı.'))},[]);
 async function run(fn:()=>Promise<string>){
  if(busy)return;
  wait(true);tell('');
  try{
   const message=await fn();
   if(message){tell(message);return}
   if(target==='self'&&editingSelf.current){if(me.otp)location.reload();else location.replace('/admin/login?next=admin');return}
   update(await team());pick('new');tell('Değişiklik kaydedildi.');
  }catch{tell('İşlem tamamlanamadı. Oturumunuzu kontrol edin.')}finally{wait(false)}
 }
 const editingSelf=useRef(false);
 return <div className="panels">
 <section><h2>Hesap yönetimi</h2>
 {me.otp||me.email==='local:admin'?<button className="older" onClick={()=>pick('self')}>Yönetici hesabım</button>:<a href="/admin/login">Yönetici şifresini değiştirmek için e-posta koduyla giriş yapın.</a>}
 <button onClick={()=>{pick('new');tell('')}}>+ Kullanıcı ekle</button>
 <form key={target} className="fields" onSubmit={e=>{
  e.preventDefault();const form=e.currentTarget;
  const data=new FormData(form);
  if(data.get('pass')!==data.get('again')){tell('Şifreler uyuşmuyor.');return}
  editingSelf.current=target==='self';
  void run(async()=>{const error=await setLogin(target,String(data.get('name')),String(data.get('pass')),String(data.get('previous')||''));if(!error)form.reset();return error});
 }}>
 <b className="wide">{target==='self'?'Yönetici giriş bilgileri':current?'Şifreyi yenile':'Yeni ekip üyesi'}</b>
 <label className="wide">Kullanıcı adı<input name="name" autoComplete="off" autoCapitalize="none" readOnly={!!current||(target==='self'&&!me.otp)} required minLength={3} maxLength={32} defaultValue={target==='self'?me.username:current?.username||''}/></label>
 {target==='self'&&!me.otp&&<label className="wide">Mevcut şifre<input name="previous" type="password" required autoComplete="current-password"/></label>}
 <label className="wide">Yeni şifre<input name="pass" type="password" required minLength={12} maxLength={128} autoComplete="new-password" placeholder="En az 12 karakter"/></label>
 <label className="wide">Şifre tekrarı<input name="again" type="password" required minLength={12} maxLength={128} autoComplete="new-password"/></label>
 <button disabled={busy} className="primary wide">{busy?'Bekleyin…':'Kaydet'}</button></form>
 {info&&<p role="status">{info}</p>}</section>
 <section><h2>Ekip üyeleri</h2><p>Üyeler tüm aktif talepleri görebilir ve düzenleyebilir. Silme ve kullanıcı yönetimi yalnızca yöneticilere açıktır.</p>
 {users.map(u=><div className="line" key={u.id}><div><b>{u.username}</b> · {u.enabled?'Aktif':'Pasif'}<small>{date(u.lastLogin)}</small></div>
 <div><button onClick={()=>{pick(u.id);tell('');window.scrollTo(0,0)}}>Şifre yenile</button>
 <button disabled={busy} className="danger" onClick={()=>{
 if(!confirm(u.username+' hesabı '+(u.enabled?'kapatılsın':'açılsın')+' mı?'))return;
 editingSelf.current=false;void run(async()=>{await toggleAccount(u.id,!u.enabled);return ''})
 }}>{u.enabled?'Pasife al':'Etkinleştir'}</button></div></div>)}
 {!users.length&&<p>Henüz ekip üyesi yok.</p>}</section></div>
}

export function Trash({reload}:{reload:()=>void}){
 const [items,set]=useState<Awaited<ReturnType<typeof trashList>>|null>(null),[info,tell]=useState('');
 useEffect(()=>{trashList().then(set).catch(()=>tell('Kayıtlar alınamadı.'))},[]);
 return <section className="panel"><h2>Çöp kutusu</h2>
 {info&&<p role="status">{info}</p>}
 {items?.length===0?<p>Silinen form yok.</p>:!items&&!info?<p>Yükleniyor…</p>:null}
 {items?.map(r=><div className="line" key={r.id}><div><b>{r.name}</b> · {r.phone}<small>{r.deletedBy} · {date(r.deletedAt)}</small></div>
 <button className="older" onClick={async()=>{
 try{if(await moveLead(r.id,r.updatedAt.toISOString(),true)){
 set(old=>old?.filter(x=>x.id!==r.id)||[]);tell('Talep geri alındı.');reload()
 }else tell('Kayıt değişmiş. Listeyi yenileyin.')}catch{tell('Geri alınamadı.')}
 }}>Geri al</button></div>)}</section>
}

export function Reports({rows}:{rows:Entry[]}){
 const total=rows.length;
 const group=(name:string,fn:(r:Entry)=>string)=>{
 const counts=new Map<string,number>();
 rows.forEach(r=>{const key=fn(r);counts.set(key,(counts.get(key)||0)+1)});
 return <section key={name}><h2>{name}</h2>{[...counts].sort((a,b)=>b[1]-a[1]).map(([k,v])=>
 <div className="stat" key={k}><div>{k}<b>{v}</b></div><progress value={v} max={total}/></div>)}</section>
 };
 if(!total)return <div className="empty">Bu seçimde raporlanacak kayıt yok.</div>;
 return <div className="panels">
 {group('Programlar',r=>r.program)}
 {group('Talep durumu',r=>stages[r.stage])}
 {group('Başvuru kanalları',r=>r.channel)}
 {group('Son düzenleyen',r=>r.owner||'Henüz işlem yok')}
 {group('Kampanyalar',r=>r.campaignId==='24689068763'?'Bursa':r.campaignId==='24684063084'?'Türkiye (Bursa hariç)':r.campaign||r.campaignId||'Kampanya bilgisi yok')}
 {group('Anahtar kelimeler',r=>r.keyword||'Kelime bilgisi yok')}
 </div>
}