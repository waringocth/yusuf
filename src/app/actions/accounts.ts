'use server';
import db from '@/lib/prisma';
import {requireCrm,startSession,endSession} from '@/lib/adminSession';
import {randomBytes,scrypt,timingSafeEqual} from 'node:crypto';

const derive=(password:string,salt:string)=>new Promise<Buffer>((resolve,reject)=>
  scrypt(password,salt,64,{N:131072,r:8,p:1,maxmem:192*1024*1024},(err,out)=>err?reject(err):resolve(out)));
const clean=(s:string)=>typeof s==='string'?s.trim().toLowerCase():'';
const valid=(s:string)=>/^[a-z0-9._-]{3,32}$/.test(s);
const denied='Kullanıcı adı veya şifre hatalı. Çok sayıda denemeden sonra 15 dakika bekleyin.';

export async function signIn(name:string,password:string){
  const username=clean(name);
  if(!valid(username)||typeof password!=='string'||password.length>128)return denied;
  const a=await db.crmAccount.findUnique({where:{username}});
  if(!a?.enabled||a.lockedUntil&&a.lockedUntil>new Date())return denied;
  const [salt,hash]=a.passwordHash.split(':');
  const where={id:a.id,version:a.version,enabled:true};
  if(!timingSafeEqual(await derive(password,salt),Buffer.from(hash,'hex'))){
    const {count}=await db.crmAccount.updateMany({where:{...where,failures:{lt:4}},data:{failures:{increment:1}}});
    if(!count)await db.crmAccount.updateMany({where:{...where,failures:{gte:4}},data:{failures:0,lockedUntil:new Date(Date.now()+900000)}});
    return denied;
  }
  const ok=await db.crmAccount.updateMany({where,data:{failures:0,lockedUntil:null,lastLogin:new Date()}});
  if(!ok.count)return denied;
  await endSession();
  await startSession('crm:'+a.id+':'+a.version);
  return '';
}

export async function team(){
  await requireCrm(true);
  return db.crmAccount.findMany({where:{adminEmail:null},select:{id:true,username:true,enabled:true,lastLogin:true},orderBy:{username:'asc'}});
}

export async function setLogin(target:number|'self'|'new',name:string,password:string,previous?:string){
  const me=await requireCrm(true);
  const username=clean(name);
  if(!valid(username))return 'Kullanıcı adı 3–32 karakter olmalı. İngilizce harf, rakam, nokta, tire ve alt çizgi kullanın.';
  if(typeof password!=='string'||password.trim().length<12||password.length>128)return 'Şifre 12–128 karakter olmalı.';
  if(target==='self'&&!me.otp){
    if(me.email!=='local:admin'||username!==me.username||!previous)return 'Mevcut şifrenizi girin.';
    const error=await signIn(me.username,previous);
    if(error)return error;
  }
  const salt=randomBytes(24).toString('hex');
  const passwordHash=salt+':'+(await derive(password,salt)).toString('hex');
  const data={username,passwordHash,failures:0,lockedUntil:null};
  try{
    if(target==='self')await db.crmAccount.upsert({where:{adminEmail:me.email},create:{...data,adminEmail:me.email},update:{...data,version:{increment:1}}});
    else if(target==='new')await db.crmAccount.create({data});
    else if(Number.isSafeInteger(target)){
      const result=await db.crmAccount.updateMany({where:{id:target,adminEmail:null,username},data:{...data,version:{increment:1}}});
      if(!result.count)return 'Kullanıcı bulunamadı.';
    }else return 'Geçersiz seçim.';
    if(target==='self'&&!me.otp)await endSession();
    return '';
  }catch{return 'Hesap kaydedilemedi. Farklı bir kullanıcı adı deneyin.'}
}

export async function toggleAccount(id:number,enabled:boolean){
  await requireCrm(true);
  if(!Number.isSafeInteger(id)||typeof enabled!=='boolean')throw Error();
  await db.crmAccount.updateMany({where:{id,adminEmail:null},data:{enabled,version:{increment:1}}});
}
