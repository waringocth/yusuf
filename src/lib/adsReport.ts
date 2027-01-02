export const campaigns = {'24684063084':'Türkiye (Bursa hariç)','24689068763':'Bursa'};
export type CampaignId=keyof typeof campaigns;
export type Metric={date:string,id:CampaignId,label:string,clicks:number,impressions:number,cost:number,conversions:number};
export type Report={hours:Metric[],groups:Metric[],terms:Metric[],at:number,truncated:boolean};
export function todayTR(now=Date.now()){
  return new Date(now+10800000).toISOString().slice(0,10);
}
export function parseReport(body:unknown,now=Date.now()):Report{
  if(!body||typeof body!=='object')throw Error();
  const v=body as Report;
  const start=todayTR(now-6*86400000);
  if(!Number.isSafeInteger(v.at)||v.at<now-900000||v.at>now+120000||typeof v.truncated!=='boolean')throw Error();
  function rows(input:Metric[],limit:number,hour=false){
    if(!Array.isArray(input)||input.length>limit)throw Error();
    return input.map(({date,id,label,clicks,impressions,cost,conversions})=>{
      if(typeof date!=='string'||!/^\d{4}-\d\d-\d\d$/.test(date)||date<start||date>todayTR(now)||
        typeof id!=='string'||!Object.hasOwn(campaigns,id)||typeof label!=='string'||!label.length||label.length>200||
        (hour&&!/^([01]\d|2[0-3])$/.test(label))||![clicks,impressions,cost].every(n=>Number.isSafeInteger(n)&&n>=0&&n<=1e13)||
        !Number.isFinite(conversions)||conversions<0||conversions>1e7)throw Error();
      return {date,id,label,clicks,impressions,cost,conversions};
    });
  }
  return {hours:rows(v.hours,336,true),groups:rows(v.groups,1000),terms:rows(v.terms,3000),at:v.at,truncated:v.truncated};
}
export function totals(rows:Metric[]){
  return rows.reduce((s,r)=>({clicks:s.clicks+r.clicks,impressions:s.impressions+r.impressions,
    cost:s.cost+r.cost,conversions:s.conversions+r.conversions}),{clicks:0,impressions:0,cost:0,conversions:0});
}
export function grouped(rows:Metric[]){
  const groups=new Map<string,Metric[]>();
  for(const r of rows){
    const key=r.id+'|'+r.label;
    if(!groups.has(key))groups.set(key,[]);
    groups.get(key)!.push(r);
  }
  return Array.from(groups.values(),items=>({...items[0],...totals(items)})).sort((a,b)=>b.cost-a.cost);
}
