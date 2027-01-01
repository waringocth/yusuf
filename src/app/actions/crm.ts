'use server';

import prisma from '@/lib/prisma';
import { requireAdmin } from '@/lib/adminSession';
import { stages, channels, programs, detectProgram, type Entry, type Stage } from '@/lib/crm';
import type { Inquiry } from '@prisma/client';

function serialize(i:Inquiry):Entry {
  const stage=i.stage && Object.hasOwn(stages,i.stage)?i.stage as Stage:
    /^TEST GTM/i.test(i.name)?'TEST':i.status;
  return {...i,stage,program:i.program||detectProgram(i.message),channel:i.channel||channels[0],
    createdAt:i.createdAt.toISOString(),updatedAt:i.updatedAt.toISOString(),followUp:i.followUp?.toISOString()||null};
}
export async function listLeads(before?:number, since?:string) {
  await requireAdmin();
  const rows=await prisma.inquiry.findMany({
    where:before?{id:{lt:before}}:since?{updatedAt:{gte:new Date(Date.parse(since)-2000)}}:{},
    orderBy:{id:'desc'},take:since?undefined:151
  });
  return {rows:(since?rows:rows.slice(0,150)).map(serialize),more:rows.length>150};
}
type Edit=Pick<Entry,'id'|'updatedAt'|'name'|'phone'|'program'|'channel'|'stage'|'notes'|'followUp'|'guests'>;
export async function saveLead(v:Edit) {
  const admin=await requireAdmin();
  const name=v.name.trim(),phone=v.phone.trim(),notes=v.notes?.trim()||null;
  if(!Object.hasOwn(stages,v.stage)||!programs.includes(v.program)||!channels.includes(v.channel)||
     !name||name.length>180||!phone||phone.length>50||(notes?.length||0)>6000||
     (v.guests!==null&&(!Number.isInteger(v.guests)||v.guests<1||v.guests>999))||
     (v.followUp&&!Number.isFinite(Date.parse(v.followUp)))||(v.stage==='FOLLOW'&&!v.followUp)) {
    return {error:'Bilgileri kontrol edin. Tekrar arama için tarih ve saat seçin.'};
  }
  const status:'NEW'|'CONTACTED'|'CLOSED'=v.stage==='NEW'?'NEW':['CLOSED','TEST','BOOKED'].includes(v.stage)?'CLOSED':'CONTACTED';
  const data={name,phone,program:v.program,channel:v.channel,stage:v.stage,status,notes,
    guests:v.guests,owner:admin.email,followUp:status!=='CLOSED'&&v.followUp?new Date(v.followUp):null};
  try {
    const row=v.id?await prisma.inquiry.update({where:{id:v.id,updatedAt:new Date(v.updatedAt)},data}):await prisma.inquiry.create({data});
    return {row:serialize(row)};
  } catch(e) {
    return {error:(e as {code?:string}).code==='P2025'?'Kayıt başka bir oturumda değişti. Kapatıp yenileyin.':'Kayıt yapılamadı. Tekrar deneyin.'};
  }
}
