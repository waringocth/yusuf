'use server';
import {cookies} from 'next/headers';
import {requireCrm} from '@/lib/adminSession';
import {digest} from '@/lib/sessionLookup';
import {allowedEndpoint,applicationKey} from '@/lib/crmPush';
import prisma from '@/lib/prisma';

export async function notificationKey(){
  await requireCrm();
  return applicationKey();
}
export async function saveDevice(endpoint:string,enabled:boolean){
  await requireCrm();
  if(!allowedEndpoint(endpoint)||typeof enabled!=='boolean')return false;
  const token=(await cookies()).get('admin_session')?.value;
  if(!token)return false;
  const session=await prisma.verificationToken.findFirstOrThrow({where:{token:digest(token),expiresAt:{gt:new Date()}},select:{id:true}});
  const sessionId=session.id;
  if(!enabled)await prisma.crmPush.deleteMany({where:{endpoint,sessionId}});
  else {
    const previous=await prisma.crmPush.findUnique({where:{endpoint}});
    if(!previous&&await prisma.crmPush.count({where:{sessionId}})>=8)return false;
    await prisma.crmPush.upsert({where:{endpoint},create:{endpoint,sessionId},update:{sessionId}});
  }
  return true;
}
