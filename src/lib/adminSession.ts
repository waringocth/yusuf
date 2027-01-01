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

export async function currentAdmin() {
  const token = (await cookies()).get(key)?.value;
  if (!token || !/^[a-f0-9]{64}$/.test(token)) return null;
  const session = await prisma.verificationToken.findFirst({
    where:{token:digest(token),expiresAt:{gt:new Date()},email:{startsWith:'session:'}}
  });
  if (!session) return null;
  return prisma.adminUser.findUnique({where:{email:session.email.slice(8)},select:{email:true}});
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
