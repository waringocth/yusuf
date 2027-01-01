import { PrismaClient } from '@prisma/client';

// Apply additive changes only after a successful production build.
// Local databases can use npm run crm:setup explicitly.
if (process.env.VERCEL_ENV === 'production' || process.argv.includes('--apply')) {
  const db = new PrismaClient();
  try {
    await db.$transaction(async tx => {
      await tx.$executeRaw`SET LOCAL lock_timeout = '3s'`;
      await tx.$executeRaw`ALTER TABLE "Inquiry"
        ADD COLUMN IF NOT EXISTS "stage" TEXT,
        ADD COLUMN IF NOT EXISTS "notes" TEXT,
        ADD COLUMN IF NOT EXISTS "followUp" TIMESTAMP(3),
        ADD COLUMN IF NOT EXISTS "program" TEXT,
        ADD COLUMN IF NOT EXISTS "channel" TEXT,
        ADD COLUMN IF NOT EXISTS "campaign" TEXT,
        ADD COLUMN IF NOT EXISTS "guests" INTEGER,
        ADD COLUMN IF NOT EXISTS "owner" TEXT`;
      await tx.inquiry.findFirst({ select: { stage:true, notes:true, followUp:true, program:true, channel:true, campaign:true, guests:true, owner:true } });
    });
    console.log('CRM columns verified');
  } finally { await db.$disconnect(); }
}
