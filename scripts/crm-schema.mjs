import { PrismaClient } from '@prisma/client';

// Apply additive changes only after a successful production build.
// Local databases can use npm run crm:setup explicitly.
if (process.env.VERCEL_ENV === 'production' || process.argv.includes('--apply')) {
  const db = new PrismaClient();
  try {
    await db.$transaction(async tx => {
      await tx.$executeRaw`SET LOCAL lock_timeout = '3s'`;
      await tx.$executeRaw`CREATE TABLE IF NOT EXISTS "AdsFeed" (id INTEGER PRIMARY KEY, "hash" TEXT, "report" JSONB)`;
      await tx.$executeRaw`ALTER TABLE "Inquiry"
        ADD COLUMN IF NOT EXISTS "deletedAt" TIMESTAMP(3),
        ADD COLUMN IF NOT EXISTS "deletedBy" TEXT,
        ADD COLUMN IF NOT EXISTS "stage" TEXT,
        ADD COLUMN IF NOT EXISTS "notes" TEXT,
        ADD COLUMN IF NOT EXISTS "followUp" TIMESTAMP(3),
        ADD COLUMN IF NOT EXISTS "program" TEXT,
        ADD COLUMN IF NOT EXISTS "channel" TEXT,
        ADD COLUMN IF NOT EXISTS "campaign" TEXT,
        ADD COLUMN IF NOT EXISTS "depositAt" TIMESTAMP(3),
        ADD COLUMN IF NOT EXISTS "bookedAt" TIMESTAMP(3),
        ADD COLUMN IF NOT EXISTS "depositUsd" INTEGER,
        ADD COLUMN IF NOT EXISTS "saleUsd" INTEGER,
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
      await tx.$executeRaw`CREATE TABLE IF NOT EXISTS "CrmPush" (
        "endpoint" TEXT PRIMARY KEY,
        "sessionId" INTEGER NOT NULL REFERENCES "VerificationToken"("id") ON DELETE CASCADE)`;
      await tx.$executeRaw`CREATE INDEX IF NOT EXISTS "CrmPush_sessionId_idx" ON "CrmPush"("sessionId")`;
      await tx.crmPush.count();
      await tx.crmAccount.findFirst({select:{id:true,version:true}});
      await tx.inquiry.findFirst({ select: { stage:true, notes:true, followUp:true, program:true, channel:true, campaign:true, gclid:true, campaignId:true, adGroupId:true, keyword:true, device:true, landingPath:true, adContent:true, utmSource:true, utmMedium:true, guests:true, owner:true } });
      if (process.env.VERCEL_ENV === 'production') {
        await tx.$executeRaw`CREATE TABLE IF NOT EXISTS "CrmMigration" ("key" TEXT PRIMARY KEY,"value" TEXT NOT NULL)`;
        const passwordHash=process.env.CRM_INITIAL_ADMIN_HASH;
        if(passwordHash && /^[a-f0-9]{48}:[a-f0-9]{128}$/.test(passwordHash)){
          const owners=await tx.adminUser.count();
          const existing=await tx.crmAccount.findUnique({where:{username:'admin'},select:{adminEmail:true}});
          if(existing && !existing.adminEmail){
            console.log('Admin setup skipped: staff username in use');
          } else {
            const first=await tx.$executeRaw`INSERT INTO "CrmMigration" ("key","value")
              VALUES ('adminLoginJan02','done') ON CONFLICT ("key") DO NOTHING`;
            if(first){
              const adminEmail=existing?.adminEmail||'local:admin';
              if(!existing){
                await tx.adminUser.create({data:{email:adminEmail}});
                console.log('Dedicated admin created; prior admin count',owners);
              }else if(!await tx.adminUser.findUnique({where:{email:adminEmail}})){
                throw Error('Admin setup failed: inactive manager');
              }
              const data={username:'admin',passwordHash,enabled:true,failures:0,lockedUntil:null};
              const result=await tx.crmAccount.upsert({where:{adminEmail},create:{...data,adminEmail},
                update:{...data,version:{increment:1}}});
              await tx.verificationToken.deleteMany({where:{email:'session:'+adminEmail}});
              const saved=await tx.crmAccount.findUniqueOrThrow({where:{id:result.id}});
              if(saved.passwordHash!==passwordHash||!saved.enabled||saved.adminEmail!==adminEmail)throw Error('Admin setup failed');
              console.log('Admin login verified');
            }
          }
        }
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
