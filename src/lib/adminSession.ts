import 'server-only';
import { randomBytes } from 'node:crypto';
import { cookies } from 'next/headers';
import prisma from '@/lib/prisma';

const key = 'admin_session';
import {digest,lookupSession} from '@/lib/sessionLookup';

export async function startSession(email:string) {
  const token = randomBytes(32).toString('hex');
  const maxAge = 604800;
  await prisma.verificationToken.create({data:{
    email:'session:'+email, token:digest(token), expiresAt:new Date(Date.now()+maxAge*1000)
  }});
  (await cookies()).set(key,token,{httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'lax',path:'/',maxAge});
}

export async function crmUser(){
  return lookupSession((await cookies()).get(key)?.value);
}
export async function currentAdmin(){
  const user=await crmUser();
  return user?.manager?{email:user.email}:null;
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
