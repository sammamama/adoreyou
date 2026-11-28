-- User feedback: star ratings per item + one free-text comment.
-- songId unique = one feedback per song (anti-spam); NULLs don't collide.
CREATE TABLE "feedback" (
    "id" TEXT NOT NULL,
    "songId" TEXT,
    "ratings" JSONB NOT NULL DEFAULT '{}',
    "experience" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "feedback_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "feedback_songId_key" ON "feedback"("songId");

ALTER TABLE "feedback" ADD CONSTRAINT "feedback_songId_fkey" FOREIGN KEY ("songId") REFERENCES "songs"("id") ON DELETE SET NULL ON UPDATE CASCADE;
