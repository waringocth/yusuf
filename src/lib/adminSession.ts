import 'server-only';
import { createHash, randomBytes } from 'node:crypto';
import { cookies } from 'next/headers';
import prisma from '@/lib/prisma';

const key = 'admin_session';
const digest = (s:string) => 'session:' + createHash('sha256').update(s).digest('hex');

export async function startSession(email:string) {
  const token = randomBytes(32).toString('hex');
  const maxAge = 604800;
  await prisma.verificationToken.create({data:{
    email:'session:'+email, token:digest(token), expiresAt:new Date(Date.now()+maxAge*1000)
  }});
  (await cookies()).set(key,token,{httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'lax',path:'/',maxAge});
}

async function identity() {
  const token = (await cookies()).get(key)?.value;
  if (!token || !/^[a-f0-9]{64}$/.test(token)) return null;
  const session = await prisma.verificationToken.findFirst({
    where:{token:digest(token),expiresAt:{gt:new Date()},email:{startsWith:'session:'}}
  });
  if (!session) return null;
  return session.email.slice(8);
}
export async function currentAdmin(){
  const email=await identity();
  if(!email||email.startsWith('crm:'))return null;
  return prisma.adminUser.findUnique({where:{email},select:{email:true}});
}
export async function crmUser(){
  const key=await identity();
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
export async function requireCrm(manager=false){
  const user=await crmUser();
  if(!user||(manager&&!user.manager))throw Error('Bu işlem için yetki gerekiyor.');
  return user;
}
export async function requireAdmin() {
  const admin = await currentAdmin();
  if (!admin) throw new Error('Oturum sona erdi. Lütfen yeniden giriş yapın.');
  return admin;
}
export async function endSession() {
  const jar = await cookies();
  const token = jar.get(key)?.value;
  if (token) await prisma.verificationToken.deleteMany({where:{token:digest(token)}});
  jar.delete(key);
}
