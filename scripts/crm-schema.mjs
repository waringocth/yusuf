import { PrismaClient } from '@prisma/client';

// Apply additive changes only after a successful production build.
// Local databases can use npm run crm:setup explicitly.
if (process.env.VERCEL_ENV === 'production' || process.argv.includes('--apply')) {
  const db = new PrismaClient();
  try {
    await db.$transaction(async tx => {
      await tx.$executeRaw`SET LOCAL lock_timeout = '3s'`;
      await tx.$executeRaw`ALTER TABLE "Inquiry"
        ADD COLUMN IF NOT EXISTS "deletedAt" TIMESTAMP(3),
        ADD COLUMN IF NOT EXISTS "deletedBy" TEXT,
        ADD COLUMN IF NOT EXISTS "stage" TEXT,
        ADD COLUMN IF NOT EXISTS "notes" TEXT,
        ADD COLUMN IF NOT EXISTS "followUp" TIMESTAMP(3),
        ADD COLUMN IF NOT EXISTS "program" TEXT,
        ADD COLUMN IF NOT EXISTS "channel" TEXT,
        ADD COLUMN IF NOT EXISTS "campaign" TEXT,
        ADD COLUMN IF NOT EXISTS "gclid" TEXT,
        ADD COLUMN IF NOT EXISTS "campaignId" TEXT,
        ADD COLUMN IF NOT EXISTS "adGroupId" TEXT,
        ADD COLUMN IF NOT EXISTS "keyword" TEXT,
        ADD COLUMN IF NOT EXISTS "device" TEXT,
        ADD COLUMN IF NOT EXISTS "landingPath" TEXT,
        ADD COLUMN IF NOT EXISTS "adContent" TEXT,
        ADD COLUMN IF NOT EXISTS "utmSource" TEXT,
        ADD COLUMN IF NOT EXISTS "utmMedium" TEXT,
        ADD COLUMN IF NOT EXISTS "guests" INTEGER,
        ADD COLUMN IF NOT EXISTS "owner" TEXT`;
      await tx.$executeRaw`CREATE TABLE IF NOT EXISTS "CrmAccount" (
        "id" SERIAL PRIMARY KEY, "username" TEXT NOT NULL UNIQUE, "adminEmail" TEXT UNIQUE,
        "passwordHash" TEXT NOT NULL, "enabled" BOOLEAN NOT NULL DEFAULT true,
        "version" INTEGER NOT NULL DEFAULT 1, "failures" INTEGER NOT NULL DEFAULT 0,
        "lockedUntil" TIMESTAMP(3), "lastLogin" TIMESTAMP(3),
        "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP)`;
      await tx.crmAccount.findFirst({select:{id:true,version:true}});
      await tx.inquiry.findFirst({ select: { stage:true, notes:true, followUp:true, program:true, channel:true, campaign:true, gclid:true, campaignId:true, adGroupId:true, keyword:true, device:true, landingPath:true, adContent:true, utmSource:true, utmMedium:true, guests:true, owner:true } });
      if (process.env.VERCEL_ENV === 'production') {
        await tx.$executeRaw`CREATE TABLE IF NOT EXISTS "CrmMigration" ("key" TEXT PRIMARY KEY,"value" TEXT NOT NULL)`;
        const once=await tx.$executeRaw`INSERT INTO "CrmMigration" ("key","value")
          VALUES ('crmArchiveJan02','done') ON CONFLICT ("key") DO NOTHING`;
        if(once) {
          const archived=await tx.inquiry.updateMany({where:{
            createdAt:{lt:new Date('2027-01-02T01:27:30+03:00')},deletedAt:null,
            OR:[{channel:null},{channel:'Web formu'}]
          },data:{deletedAt:new Date(),deletedBy:'İlk temizlik'}});
          console.log('Archived prior forms:',archived.count);
        }
      }
    });
    console.log('CRM columns verified');
  } finally { await db.$disconnect(); }
}
