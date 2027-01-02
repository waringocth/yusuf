'use server';

import prisma from '@/lib/prisma';
import { requireCrm } from '@/lib/adminSession';
import { stages, channels, programs, detectProgram, type Entry, type Stage } from '@/lib/crm';
import type { Inquiry } from '@prisma/client';

function serialize(i:Inquiry):Entry {
  const stage=i.stage && Object.hasOwn(stages,i.stage)?i.stage as Stage:
    /^TEST GTM/i.test(i.name)?'TEST':i.status;
  return {...i,stage,depositAt:i.depositAt?.toISOString()??null,bookedAt:i.bookedAt?.toISOString()??null,program:i.program||detectProgram(i.message),channel:i.channel||channels[0],
    createdAt:i.createdAt.toISOString(),updatedAt:i.updatedAt.toISOString(),followUp:i.followUp?.toISOString()||null};
}
export async function listLeads(before?:number, since?:string) {
  await requireCrm();
  const rows=await prisma.inquiry.findMany({
    where:before?{id:{lt:before},deletedAt:null}:since?{updatedAt:{gte:new Date(Date.parse(since)-2000)}}:{deletedAt:null},
    orderBy:{id:'desc'},take:since?undefined:151
  });
  return {rows:(since?rows:rows.slice(0,150)).filter(r=>!r.deletedAt).map(serialize),
    removed:rows.filter(r=>r.deletedAt).map(r=>r.id),more:rows.length>150};
}
type Edit=Pick<Entry,'id'|'updatedAt'|'name'|'phone'|'program'|'channel'|'stage'|'notes'|'followUp'|'guests'|'depositUsd'|'saleUsd'>;
export async function saveLead(v:Edit) {
  const admin=await requireCrm();
  if(!Number.isSafeInteger(v.id)||v.id<0)return {error:'Geçersiz kayıt.'};
  const name=v.name.trim(),phone=v.phone.trim(),notes=v.notes?.trim()||null;
  if(!Object.hasOwn(stages,v.stage)||!programs.includes(v.program)||!channels.includes(v.channel)||
     !name||name.length>180||!phone||phone.length>50||(notes?.length||0)>6000||
     (v.guests!==null&&(!Number.isInteger(v.guests)||v.guests<1||v.guests>999))||
     (v.followUp&&!Number.isFinite(Date.parse(v.followUp)))||(v.stage==='FOLLOW'&&!v.followUp)) {
    return {error:'Bilgileri kontrol edin. Tekrar arama için tarih ve saat seçin.'};
  }
  const prior=v.id?await prisma.inquiry.findUnique({where:{id:v.id},select:{stage:true,bookedAt:true,depositAt:true,depositUsd:true,saleUsd:true}}):null;
  const depositUsd=v.depositUsd===undefined?prior?.depositUsd??null:v.depositUsd;
  const saleUsd=v.saleUsd===undefined?prior?.saleUsd??null:v.saleUsd;
  if([depositUsd,saleUsd].some(n=>n!==null&&(!Number.isSafeInteger(n)||n<1||n>10000000))||
     (depositUsd&&saleUsd&&depositUsd>saleUsd))return {error:'Pozitif tam dolar girin. Kapora satış tutarını aşamaz.'};
  const bookedAt=prior?.bookedAt??(v.stage==='BOOKED'&&prior?.stage!=='BOOKED'?new Date():null);
  const depositAt=prior?.depositAt??(v.stage==='DEPOSIT'&&prior?.stage!=='DEPOSIT'?new Date():null);
  const status:'NEW'|'CONTACTED'|'CLOSED'=v.stage==='NEW'?'NEW':['CLOSED','TEST','BOOKED'].includes(v.stage)?'CLOSED':'CONTACTED';
  const data={depositUsd,saleUsd,depositAt,bookedAt,name,phone,program:v.program,channel:v.channel,stage:v.stage,status,notes,
    guests:v.guests,owner:admin.username||admin.email,followUp:status!=='CLOSED'&&v.followUp?new Date(v.followUp):null};
  try {
    const row=v.id?await prisma.inquiry.update({where:{id:v.id,deletedAt:null,updatedAt:new Date(v.updatedAt)},data}):await prisma.inquiry.create({data});
    return {row:serialize(row)};
  } catch(e) {
    return {error:(e as {code?:string}).code==='P2025'?'Kayıt başka bir oturumda değişti. Kapatıp yenileyin.':'Kayıt yapılamadı. Tekrar deneyin.'};
  }
}

export async function trashList(){
  await requireCrm(true);
  return prisma.inquiry.findMany({where:{deletedAt:{not:null}},orderBy:{deletedAt:'desc'},
    select:{id:true,name:true,phone:true,deletedAt:true,deletedBy:true,updatedAt:true}});
}
export async function moveLead(id:number,updatedAt:string,restore=false){
  const user=await requireCrm(true);
  if(!Number.isSafeInteger(id)||typeof updatedAt!=='string'||typeof restore!=='boolean')throw Error();
  const result=await prisma.inquiry.updateMany({where:{id,updatedAt:new Date(updatedAt),deletedAt:restore?{not:null}:null},
    data:{deletedAt:restore?null:new Date(),deletedBy:restore?null:user.username||user.email}});
  return result.count===1;
}
