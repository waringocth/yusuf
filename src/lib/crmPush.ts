import 'server-only';
import {createPrivateKey,createPublicKey,sign} from 'node:crypto';
import prisma from '@/lib/prisma';
import {sessionUser} from '@/lib/sessionLookup';

function signingKey(){
  return createPrivateKey({key:Buffer.from(process.env.CRM_PUSH_SIGNING_KEY||'','base64'),format:'der',type:'pkcs8'});
}
export function applicationKey(){
  const {x,y}=createPublicKey(signingKey()).export({format:'jwk'});
  return Buffer.concat([Buffer.from([4]),Buffer.from(x!,'base64url'),Buffer.from(y!,'base64url')]).toString('base64url');
}
export function allowedEndpoint(value:string){
  if(typeof value!=='string'||value.length>2000)return false;
  try{
    const u=new URL(value);
    if(u.protocol!=='https:'||u.port||u.password||u.username||u.hash||u.pathname==='/')return false;
    return ['fcm.googleapis.com','updates.push.services.mozilla.com','web.push.apple.com','push.apple.com'].includes(u.hostname)
      || /^(?:[a-z0-9-]+\.)+(?:notify\.windows\.com|push\.apple\.com)$/.test(u.hostname);
  }catch{return false}
}
const encode=(obj:object)=>Buffer.from(JSON.stringify(obj)).toString('base64url');

// Empty Web Push. No personal data leaves the CRM.
export async function deliver(endpoint:string){
  if(!allowedEndpoint(endpoint))return 410;
  const body=encode({typ:'JWT',alg:'ES256'})+'.'+encode({
    aud:new URL(endpoint).origin,exp:Math.floor(Date.now()/1000)+3600,sub:'https://www.kilincturizm.com'
  });
  const signature=sign('sha256',Buffer.from(body),{key:signingKey(),dsaEncoding:'ieee-p1363'}).toString('base64url');
  const result=await fetch(endpoint,{method:'POST',redirect:'error',signal:AbortSignal.timeout(7000),
    headers:{Authorization:'vapid t='+body+'.'+signature+', k='+applicationKey(),TTL:'900',Urgency:'high'},
    body:new Uint8Array(0)});
  return result.status;
}
export async function notifyForms(){
  const devices=await prisma.crmPush.findMany({select:{endpoint:true,sessionId:true,session:{select:{email:true,expiresAt:true}}}});
  const results=await Promise.allSettled(devices.map(async ({session,...device})=>{
    const active=session.expiresAt>new Date()&&await sessionUser(session.email);
    const status=active?await deliver(device.endpoint):410;
    if(status===410||status===404)await prisma.crmPush.deleteMany({where:device});
    else if(status<200||status>=300)throw Error('Push rejected');
  }));
  const failed=results.filter(r=>r.status==='rejected').length;
  if(failed)console.warn('CRM push delivery failures',failed);
}
