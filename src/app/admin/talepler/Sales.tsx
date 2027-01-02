import { useState } from 'react';
import { campaignName, type Entry } from '@/lib/crm';

function download(rows:Entry[],name:string){
  const lines=['Google Click ID,Conversion Name,Conversion Time,Conversion Value,Conversion Currency,Order ID'];
  for(const r of rows){
    const time=new Date(r.bookedAt!).toISOString().slice(0,19).replace('T',' ')+'+0000';
    lines.push([r.gclid,'"'+name+'"',time,r.saleUsd,'USD','kilinc-'+r.id].join(','));
  }
  const url=URL.createObjectURL(new Blob([lines.join('\r\n')],{type:'text/csv;charset=utf-8'}));
  const a=document.createElement('a');
  a.href=url;
  a.download='kilinc-kesin-kayit.csv';
  a.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}

export default function Sales({rows,manager}:{rows:Entry[],manager:boolean}){
  const [detail,setDetail]=useState(false);
  const [name,setName]=useState('');
  const groups=new Map<string,{count:number,deposit:number,sales:number,value:number}>();
  const booked=rows.filter(r=>r.stage==='BOOKED');
  const ready=booked.filter(r=>r.bookedAt&&r.saleUsd&&r.gclid&&/^[a-zA-Z0-9_][a-zA-Z0-9_.~-]{0,511}$/.test(r.gclid)
    &&Date.now()-Date.parse(r.createdAt)<90*86400000);
  for(const r of rows){
    if(r.stage==='TEST')continue;
    const key=campaignName(r)+(detail?' · '+(r.keyword||'Kelime yok'):'');
    const g=groups.get(key)??{count:0,deposit:0,sales:0,value:0};
    g.count++;
    if(r.stage==='DEPOSIT')g.deposit++;
    if(r.stage==='BOOKED'){g.sales++;g.value+=r.saleUsd||0}
    groups.set(key,g);
  }
  if(!groups.size)return null;
  return <section className="sales">
    <div className="bar"><h2>Satış performansı</h2>
      <button aria-pressed={detail} onClick={()=>setDetail(!detail)}>{detail?'Kampanyaya dön':'Kelimeye göre ayır'}</button></div>
    <div style={{overflowX:'auto'}}><table><thead><tr><th>Kampanya{detail?' ve kelime':''}</th><th>Talep</th><th>Kapora</th><th>Kesin kayıt</th><th>Kayıt oranı</th><th>Satış ($)</th></tr></thead>
    <tbody>{[...groups].sort((a,b)=>b[1].sales-a[1].sales||b[1].count-a[1].count).map(([key,g])=>
      <tr key={key}><th>{key}</th><td>{g.count}</td><td>{g.deposit}</td><td>{g.sales}</td><td>%{(100*g.sales/g.count).toLocaleString('tr-TR',{maximumFractionDigits:1})}</td><td>{g.value.toLocaleString('tr-TR')}</td></tr>)}</tbody></table></div>
    <p>Filtrelenen taleplerin güncel durumu esas alınır. Kesin kayda geçenler kapora sütunundan çıkar. Tutarı eksik {booked.filter(r=>!r.saleUsd).length} kesin kayıt var.</p>
    {manager&&<details><summary>Google Ads için CSV · {ready.length} uygun kayıt</summary>
      <p>Yalnızca yüklü ve filtrelenmiş son 90 günlük başvurulardan GCLID, kayıt zamanı ve satış tutarı bulunan kesin kayıtlar dahil edilir. Google’a otomatik gönderilmez.</p>
      <label>Ads’teki dönüşümün tam adı<input placeholder="Kesin Kayıt" value={name} onChange={e=>setName(e.target.value)}/></label>
      <button className="primary" disabled={!ready.length||!/^[\p{L}0-9][\p{L}\p{M}0-9 ._()|-]{0,99}$/u.test(name.trim())} onClick={()=>download(ready,name.trim())}>CSV indir</button>
    </details>}
  </section>
}
