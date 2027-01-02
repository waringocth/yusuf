import 'server-only';
import { createHash } from 'node:crypto';
import prisma from '@/lib/prisma';

export const digest = (s:string) => 'session:' + createHash('sha256').update(s).digest('hex');

export async function lookupSession(token:string|undefined) {
  if (!token || !/^[a-f0-9]{64}$/.test(token)) return null;
  const session = await prisma.verificationToken.findFirst({
    where:{token:digest(token),expiresAt:{gt:new Date()},email:{startsWith:'session:'}}
  });
  if (!session) return null;
  return sessionUser(session.email);
}
export async function sessionUser(identity:string){
  if(!identity.startsWith('session:'))return null;
  const key=identity.slice(8);
  if(!key)return null;
  if(!key.startsWith('crm:')){
    const admin=await prisma.adminUser.findUnique({where:{email:key}});
    if(!admin)return null;
    const account=await prisma.crmAccount.findUnique({where:{adminEmail:key},select:{username:true}});
    return {username:account?.username||'',email:key,manager:true,otp:true};
  }
  const [,id,version]=key.split(':');
  const account=await prisma.crmAccount.findFirst({where:{id:Number(id),version:Number(version),enabled:true}});
  if(!account)return null;
  if(account.adminEmail&&!await prisma.adminUser.findUnique({where:{email:account.adminEmail}}))return null;
  return {username:account.username,email:account.adminEmail||account.username,manager:!!account.adminEmail,otp:false};
}
