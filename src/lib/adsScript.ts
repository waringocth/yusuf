import 'server-only';
export function adsScript(key:string){
  return String.raw`// Kılınç Turizm • salt okunur • her saat çalıştırın. Bu kodu paylaşmayın.
function main() {
  var account=AdsApp.currentAccount();
  if(account.getCustomerId().replace(/\D/g,'')!=='6474074953'||account.getCurrencyCode()!=='TRY')
    throw new Error('Kılınç Turizm hesabını ve para birimini kontrol edin.');
  var tz=account.getTimeZone();
  var at=Date.now();
  var date=function(t){return Utilities.formatDate(new Date(t),tz,'yyyy-MM-dd')};
  if(date(at)!==Utilities.formatDate(new Date(at),'Europe/Istanbul','yyyy-MM-dd'))
    throw new Error('Hesap gününü Türkiye saatiyle kontrol edin.');
  var where=" WHERE campaign.id IN (24684063084,24689068763) AND segments.date BETWEEN '"+date(at-6*86400000)+"' AND '"+date(at)+"'";
  var truncated=false;
  function read(source,extra,filter,label,limit){
    var q='SELECT campaign.id, segments.date, metrics.clicks, metrics.impressions, metrics.cost_micros, metrics.conversions, '+extra+' FROM '+source+where+filter+' ORDER BY metrics.cost_micros DESC LIMIT '+(limit+1);
    var result=AdsApp.search(q), data=[];
    while(result.hasNext()){
      if(data.length===limit){truncated=true;break}
      var r=result.next(), m=r.metrics;
      data.push({id:String(r.campaign.id),date:r.segments.date,label:String(label(r)).slice(0,200),
        clicks:Number(m.clicks||0),impressions:Number(m.impressions||0),cost:Number(m.costMicros||0),conversions:Number(m.conversions||0)});
    }
    return data;
  }
  var hours=read('campaign','segments.hour','',function(r){return ('0'+Number(r.segments.hour||0)).slice(-2)},336);
  var groups=read('ad_group','ad_group.name','',function(r){return r.adGroup.name},1000);
  var terms=read('search_term_view','search_term_view.search_term',' AND metrics.clicks > 0',function(r){
    var s=r.searchTermView.searchTerm;
    return /@|(?:\d[ .()+-]*){7}/.test(s)?'Gizlenmiş terim':s;
  },3000);
  var body={at:at,hours:hours,groups:groups,terms:terms,truncated:truncated};
  if(AdsApp.getExecutionInfo().isPreview()){
    Logger.log('Önizleme. CRM’ye gönderilmedi. Saat: '+hours.length+' Grup: '+groups.length+' Terim: '+terms.length);
    return;
  }
  var res=UrlFetchApp.fetch('https://www.kilincturizm.com/api/ads-report',{
    method:'post',contentType:'application/json',headers:{Authorization:'Bearer ${key}'},
    payload:JSON.stringify(body),followRedirects:false,muteHttpExceptions:true
  });
  if(res.getResponseCode()!==200||JSON.parse(res.getContentText()).ok!==true)
    throw new Error('CRM aktarımı başarısız. HTTP '+res.getResponseCode());
  Logger.log('CRM güncellendi. Arama terimi satırları: '+terms.length);
}`;
}
