export const stages = {NEW:'Yeni', CONTACTED:'Görüşüldü', UNREACHED:'Ulaşılamadı', FOLLOW:'Tekrar ara', HOT:'Potansiyel', DEPOSIT:'Kapora alındı', BOOKED:'Kesin kayıt', CLOSED:'Kapandı', TEST:'Test'};
export type Stage=keyof typeof stages;
export const programs=['Ramazan • Son 15 gün','Ramazan • 38 veya 40 gün','Ramazan','Şevval','Diğer'];
export const channels=['Web formu','Telefon','WhatsApp','Ofis'];
export function detectProgram(message:string|null) {
  const s=(message||'').split('\n')[0].toLocaleLowerCase('tr');
  if(s.includes('şevval'))return programs[3];
  if(s.includes('ramazan'))return programs[s.includes('15 gün')?0:/38|40/.test(s)?1:2];
  return programs[4];
}
export function phoneDigits(s:string){
  const num=s.replace(/\D/g,'').replace(/^00/,'');
  if(num.length===11 && num.startsWith('0')) return '90'+num.slice(1);
  return num.length===10?'90'+num:num;
}
export type AdInfo = Partial<Record<'gclid'|'campaignId'|'adGroupId'|'keyword'|'device'|'landingPath'|'adContent'|'utmSource'|'utmMedium',string|null>>;

export function cleanAdInfo(input?:AdInfo):AdInfo {
  const valid=(v:unknown,re:RegExp)=>typeof v==='string'&&re.test(v)?v:null;
  const id=/^\d{1,22}$/, label=/^[a-zA-Z0-9_.-]{1,80}$/;
  return {
    campaignId:valid(input?.campaignId,id),adGroupId:valid(input?.adGroupId,id),
    keyword:valid(input?.keyword,/^[\p{L}\p{M}\d .’'\-+]{1,120}$/u),
    device:valid(input?.device,/^[mct]$/),
    gclid:valid(input?.gclid,/^[A-Za-z0-9_.~-]{1,512}$/),
    landingPath:valid(input?.landingPath,/^\/[\w/-]{0,180}$/),
    utmSource:valid(input?.utmSource,label),utmMedium:valid(input?.utmMedium,label),
    adContent:valid(input?.adContent,label),
  };
}


export function campaignLabel(v:unknown) {
  return typeof v==='string' && /^[\p{L}\p{M}0-9 _().|+-]{1,120}$/u.test(v)?v.trim()||undefined:undefined;
}

// Keep the latest tagged visit for this tab, including internal navigation.
export function attribution(){
  const p=new URLSearchParams(window.location.search);
  const campaign=campaignLabel(p.get('utm_campaign'));
  const ad=cleanAdInfo({
    campaignId:p.get('campaignid')||p.get('campaign_id')||p.get('utm_id')||campaign,
    adGroupId:p.get('adgroupid')||p.get('adgroup_id'),
    keyword:p.get('keyword')||p.get('utm_term'),device:p.get('device'),
    gclid:p.get('gclid'),landingPath:window.location.pathname,
    utmSource:p.get('utm_source'),utmMedium:p.get('utm_medium'),adContent:p.get('utm_content')
  });
  const key='kilinc.visit.v1';
  try {
    if (campaign||ad.gclid||ad.campaignId||ad.utmSource||ad.utmMedium||ad.keyword||ad.adGroupId||ad.adContent||p.has('wbraid')||p.has('gbraid')) {
      sessionStorage.setItem(key,JSON.stringify({campaign,ad,at:Date.now()}));
    } else {
      const prior=JSON.parse(sessionStorage.getItem(key)||'null');
      if(prior && Date.now()-prior.at<86400000) return {campaign:campaignLabel(prior.campaign),ad:cleanAdInfo(prior.ad)};
    }
  }catch{/* The current URL still works with storage disabled. */}
  return {campaign,ad};
}

export function campaignName(r:Entry){
  return r.campaignId==='24689068763'?'Bursa':r.campaignId==='24684063084'?'Türkiye (Bursa hariç)':r.campaign||r.campaignId||(r.gclid?'Google Ads':'Kampanya bilgisi yok');
}
export type Entry=AdInfo & {
  depositAt?:string|null; bookedAt?:string|null; depositUsd?:number|null; saleUsd?:number|null;
  id:number; name:string; phone:string; email:string|null; message:string|null;
  program:string; channel:string; campaign:string|null; owner:string|null; guests:number|null;
  notes:string|null; stage:Stage; followUp:string|null; createdAt:string; updatedAt:string;
};
