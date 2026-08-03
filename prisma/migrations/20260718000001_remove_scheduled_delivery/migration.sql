-- Scheduled delivery removed — gifts always email immediately on creation.
ALTER TABLE "gifts" DROP COLUMN "deliverAt";
