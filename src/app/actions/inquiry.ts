'use server';

import { after } from 'next/server';
import { notifyForms } from '@/lib/crmPush';
import prisma from '@/lib/prisma';
import { Resend } from 'resend';
import { detectProgram, cleanAdInfo, type AdInfo } from '@/lib/crm';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function createInquiry(data: {
  tourId?: number;
  campaign?: string;
  ad?: AdInfo;
  name: string;
  phone: string;
  email?: string;
  message?: string;
}) {
  try {
    const name=data.name.trim(), phone=data.phone.trim(), message=data.message?.trim()||null;
    if (!name || !phone || name.length>180 || phone.length>50 || (message?.length||0)>8000 || (data.email?.length||0)>320) {
      return {success:false,error:'Ad, telefon ve mesaj alanlarını kontrol edin.'};
    }
    const program=detectProgram(message);
    const inquiry=await prisma.inquiry.create({data:{
      name, phone, message, email:data.email?.trim()||null,
      tourId:data.tourId || null, channel:'Web formu', program,
      ...cleanAdInfo(data.ad),
      campaign:data.campaign && /^[a-zA-Z0-9_-]{1,64}$/.test(data.campaign)?data.campaign:null
    }});
    try {
      after(async()=>{try{await notifyForms()}catch{console.warn('CRM push unavailable')}});
    }catch{console.warn('CRM push scheduling unavailable')}
    try {
      const title=data.tourId?'Tur #'+inquiry.tourId:program;
      const response=await resend.emails.send({
        from:'Kılınç Turizm <onboarding@resend.dev>',to:'yigitcankerimbusiness@gmail.com',
        subject:'Yeni Talep: '+title,
        text:[title,name,phone,inquiry.email||'',message||'','https://www.kilincturizm.com/crm'].join('\n')
      });
      if (response.error) console.error('Talep bildirimi gönderilemedi',inquiry.id);
    } catch {
      console.error('Talep bildirimi gönderilemedi',inquiry.id);
    }
    return {success:true};
  } catch {
    return {success:false,error:'Talebiniz kaydedilemedi. Lütfen tekrar deneyin veya bizi arayın.'};
  }
}
