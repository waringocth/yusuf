import {createHash} from 'node:crypto';
import prisma from '@/lib/prisma';
import {parseReport} from '@/lib/adsReport';

export async function POST(request:Request){
  const auth=request.headers.get('authorization')||'';
  const fail=(status:number)=>Response.json({ok:false},{status});
  if(!/^Bearer [a-f0-9]{64}$/.test(auth))return fail(401);
  if(!request.headers.get('content-type')?.startsWith('application/json'))return fail(415);
  if(Number(request.headers.get('content-length'))>2500000)return fail(413);
  const hash=createHash('sha256').update(auth.slice(7)).digest('hex');
  const rows=await prisma.$queryRaw<{id:number}[]>`SELECT id FROM "AdsFeed" WHERE id=1 AND "hash"=${hash}`;
  if(!rows.length)return fail(401);
  let report;
  try{
    const raw=await request.text();
    if(raw.length>2500000)return fail(413);
    report=parseReport(JSON.parse(raw));
  }catch{return fail(400)}
  const updated=await prisma.$executeRaw`UPDATE "AdsFeed" SET "report"=${JSON.stringify(report)}::jsonb
    WHERE id=1 AND "hash"=${hash} AND COALESCE(("report"->>'at')::bigint,0)<=${BigInt(report.at)}`;
  return updated?Response.json({ok:true}):fail(409);
}
