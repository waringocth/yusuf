'use server';

import {randomBytes,createHash} from 'node:crypto';
import {requireCrm} from '@/lib/adminSession';
import {adsScript} from '@/lib/adsScript';
import type {Report} from '@/lib/adsReport';
import prisma from '@/lib/prisma';

export async function loadReport(){
  await requireCrm(true);
  const [row]=await prisma.$queryRaw<{report:Report|null,enabled:boolean}[]>
    `SELECT "report", ("hash" IS NOT NULL) AS enabled FROM "AdsFeed" WHERE id=1`;
  return {report:row?.report??null,enabled:!!row?.enabled};
}

export async function issueScript(){
  await requireCrm(true);
  const key=randomBytes(32).toString('hex');
  const hash=createHash('sha256').update(key).digest('hex');
  await prisma.$executeRaw`INSERT INTO "AdsFeed" (id,"hash") VALUES (1,${hash})
    ON CONFLICT (id) DO UPDATE SET "hash"=EXCLUDED."hash"`;
  return adsScript(key);
}
export async function disableFeed(){
  await requireCrm(true);
  await prisma.$executeRaw`UPDATE "AdsFeed" SET "hash"=NULL WHERE id=1`;
}
