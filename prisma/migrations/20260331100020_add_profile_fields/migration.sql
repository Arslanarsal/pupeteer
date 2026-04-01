-- AlterTable
ALTER TABLE "leads" ADD COLUMN     "connection_count" TEXT,
ADD COLUMN     "education" JSONB,
ADD COLUMN     "experience" JSONB,
ADD COLUMN     "follower_count" TEXT,
ADD COLUMN     "profile_photo_url" TEXT,
ADD COLUMN     "skills" TEXT[] DEFAULT ARRAY[]::TEXT[],
ADD COLUMN     "website_url" TEXT;
