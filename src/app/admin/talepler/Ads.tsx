'use client';

import {useEffect,useState} from 'react';
import {loadReport,issueScript,disableFeed} from '@/app/actions/adsReport';
import {campaigns,grouped,totals,todayTR,type Metric,type Report} from '@/lib/adsReport';

const fmt=(n:number)=>n.toLocaleString('tr-TR',{maximumFractionDigits:2});
const money=(n:number)=>fmt(n/1e6)+' ₺';
function Table({title,rows}:{title:string,rows:Metric[]}){
  const [limit,show]=useState(25);
  return <section className="sales">
    <h2>{title} · {rows.length}</h2>
    {!rows.length?<p>Bu seçimde veri yok.</p>:<div style={{overflowX:'auto'}}>
      <table><thead><tr><th>Ad / Kampanya</th><th>Harcama</th><th>Tıklama</th><th>Gösterim</th><th>TO</th><th>Ort. TBM</th><th>Dönüşüm</th><th>EBM</th></tr></thead>
        <tbody>{rows.slice(0,limit).map(r=><tr key={r.id+'|'+r.label}>
          <th>{r.label}{r.label!==campaigns[r.id]&&<small>{campaigns[r.id]}</small>}</th>
          <td>{money(r.cost)}</td><td>{fmt(r.clicks)}</td><td>{fmt(r.impressions)}</td>
          <td>{r.impressions?'%'+fmt(100*r.clicks/r.impressions):'—'}</td><td>{r.clicks?money(r.cost/r.clicks):'—'}</td>
          <td>{fmt(r.conversions)}</td><td>{r.conversions?money(r.cost/r.conversions):'—'}</td>
        </tr>)}</tbody></table></div>}
    {limit<rows.length&&<button onClick={()=>show(limit+50)}>Daha fazla göster</button>}
  </section>
}

export default function Ads(){
  const [data,set]=useState<{report:Report|null,enabled:boolean}|null>(null);
  const [script,code]=useState(''),[notice,say]=useState(''),[busy,lock]=useState(false);
  const [period,days]=useState(1),[campaign,choose]=useState(''),[term,search]=useState('');
  async function refresh(){
    try{set(await loadReport())}catch{say('Rapor alınamadı. Oturumunuzu kontrol edin.')}
  }
  useEffect(()=>{void refresh();const id=setInterval(()=>{if(!document.hidden)void refresh()},300000);return ()=>clearInterval(id)},[]);
  async function change(off=false){
    if(busy||!data)return;
    if(data.enabled&&!confirm('Eski scriptin erişimi sonlanacak. Devam edilsin mi?'))return;
    lock(true);say('');
    try{
      if(off){await disableFeed();code('')}else code(await issueScript());
      await refresh();
    }catch{say('İşlem tamamlanamadı. Raporu yenileyin.')}finally{lock(false)}
  }
  const report=data?.report;
  const now=Date.now(),end=todayTR(period===-1?now-86400000:now),start=period===7?todayTR(now-6*86400000):end;
  const include=(r:Metric)=>r.date>=start&&r.date<=end&&(!campaign||r.id===campaign);
  const hours=report?.hours.filter(include)||[],sum=totals(hours);
  const terms=grouped(report?.terms.filter(include)||[]).filter(r=>r.label.toLocaleLowerCase('tr').includes(term.trim().toLocaleLowerCase('tr')));
  return <>
    <div className="bar"><h1>Google Ads</h1><button onClick={()=>void refresh()}>Yenile</button></div>
    {notice&&<p role="status">{notice}</p>}
    <div className="panels">
      <section className="sales">
        <h2>{report?'Son aktarım · '+new Date(report.at).toLocaleString('tr-TR',{timeZone:'Europe/Istanbul'}):data?'İlk rapor bekleniyor':'Yükleniyor…'}</h2>
        {report&&now-report.at>7200000&&<p role="alert">Veri iki saatten eski. Google Ads komut dosyasının çalışma geçmişini kontrol edin.</p>}
        {data&&<details open={!report||!!script}>
          <summary>{data.enabled?'Script anahtarı etkin · Ayarlar':'Google Ads bağlantısını kur'}</summary>
          <p>Google Ads → Araçlar → Toplu işlemler → Komut dosyaları bölümünde yeni bir dosya açın. Kodu yapıştırın, yetkilendirin ve önizleyin. Ardından çalıştırıp saatlik planlayın.</p>
          <p>Önizleme veri yazmaz. Kod yalnızca bu ekranda bir kez gösterilir. Erişim anahtarı içerir, paylaşmayın.</p>
          <button className="primary" disabled={busy} onClick={()=>void change()}>{data.enabled?'Anahtarı yenile ve kod oluştur':'Script oluştur'}</button>
          {data.enabled&&<button disabled={busy} onClick={()=>void change(true)}>Erişimi kapat</button>}
          {script&&<><button onClick={async()=>{try{await navigator.clipboard.writeText(script);say('Kod kopyalandı.')}catch{say('Kod alanından elle kopyalayın.')}}}>Kodu kopyala</button>
            <textarea aria-label="Google Ads kodu" style={{width:'100%',fontFamily:'monospace',fontSize:12}} rows={8} readOnly value={script} onFocus={e=>e.target.select()}/>
            <button onClick={()=>code('')}>Kodu gizle</button></>}
        </details>}
      </section>
      {report&&<>
        <section className="sales">
          <div className="filters">
            <select aria-label="Reklam dönemi" value={period} onChange={e=>days(+e.target.value)}><option value={1}>Bugün</option><option value={-1}>Dün</option><option value={7}>Son 7 gün</option></select>
            <select aria-label="Reklam kampanyası" value={campaign} onChange={e=>choose(e.target.value)}><option value="">İki kampanya</option>{Object.entries(campaigns).map(([id,name])=><option key={id} value={id}>{name}</option>)}</select>
          </div>
          <h2>{money(sum.cost)} · {fmt(sum.clicks)} tıklama · {fmt(sum.conversions)} dönüşüm</h2>
          <p>Dönüşümler Google Ads’in raporladığı işlemlerdir. Kesin kayıtlar için Raporlar sekmesine bakın.</p>
          {report.truncated&&<p>Satır sınırına ulaşıldı. Bazı ayrıntılar eksik olabilir.</p>}
        </section>
        <Table title="Kampanyalar" rows={grouped(hours.map(r=>({...r,label:campaigns[r.id]})))}/>
        <Table title="Reklam grupları" rows={grouped(report.groups.filter(include))}/>
        <section className="sales"><input placeholder="Arama terimi filtrele" aria-label="Arama terimi filtrele" value={term} onChange={e=>search(e.target.value)}/>
          <p>Yalnızca Google’ın gösterdiği tıklanmış terimler. Toplam harcama kampanya verisinden hesaplanır.</p></section>
        <Table title="Arama terimleri" rows={terms}/>
        <Table title="Saatlik dağılım" rows={grouped(hours).sort((a,b)=>a.label.localeCompare(b.label)).map(r=>({...r,label:r.label+':00'}))}/>
      </>}
    </div>
  </>
}
