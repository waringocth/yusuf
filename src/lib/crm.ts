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
export function campaignHint(){
  const v=new URLSearchParams(window.location.search).get('utm_campaign');
  return v && /^[a-zA-Z0-9_-]{1,64}$/.test(v)?v:undefined;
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

export function adInfo(){
  const p=new URLSearchParams(window.location.search);
  return cleanAdInfo({
    campaignId:p.get('campaignid'),adGroupId:p.get('adgroupid'),
    keyword:p.get('keyword')||p.get('utm_term'),device:p.get('device'),
    gclid:p.get('gclid'),landingPath:window.location.pathname,
    utmSource:p.get('utm_source'),utmMedium:p.get('utm_medium'),adContent:p.get('utm_content')
  });
}
export type Entry=AdInfo & {
  id:number; name:string; phone:string; email:string|null; message:string|null;
  program:string; channel:string; campaign:string|null; owner:string|null; guests:number|null;
  notes:string|null; stage:Stage; followUp:string|null; createdAt:string; updatedAt:string;
};
