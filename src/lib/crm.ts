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
export type Entry={
  id:number; name:string; phone:string; email:string|null; message:string|null;
  program:string; channel:string; campaign:string|null; owner:string|null; guests:number|null;
  notes:string|null; stage:Stage; followUp:string|null; createdAt:string; updatedAt:string;
};
