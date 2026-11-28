// User feedback — star ratings per item (lib/feedback.ts) + one free-text
// comment. Anonymous; songId optional.
//
// Anti-spam: hidden honeypot field, one feedback per song (unique songId),
// and an IP rate limit (in-memory, per-instance — same caveat as /api/lyrics).

import { NextRequest, NextResponse } from 'next/server';
import { Prisma } from '@prisma/client';
import { prisma } from '@/lib/db';
import { FEEDBACK_KEYS, FEEDBACK_TEXT_MAX } from '@/lib/feedback';

const RATE_LIMIT = 3;
const WINDOW_MS = 24 * 60 * 60 * 1000; // 1 day
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= RATE_LIMIT) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

const ok = () => NextResponse.json({ data: { ok: true }, error: null });

export async function POST(req: NextRequest) {
  let body: {
    songId?: unknown;
    ratings?: unknown;
    experience?: unknown;
    website?: unknown; // honeypot — real users never see or fill it
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { data: null, error: 'Invalid JSON body.' },
      { status: 400 }
    );
  }

  // Bot filled the hidden field — pretend success, store nothing.
  if (typeof body.website === 'string' && body.website) return ok();

  const ip =
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown';
  if (rateLimited(ip)) {
    return NextResponse.json(
      { data: null, error: 'Thanks — we already have your feedback.' },
      { status: 429 }
    );
  }

  // Keep only known keys with integer 1–5 values.
  const ratings: Record<string, number> = {};
  if (body.ratings && typeof body.ratings === 'object') {
    for (const [key, value] of Object.entries(body.ratings)) {
      if (
        FEEDBACK_KEYS.includes(key) &&
        Number.isInteger(value) &&
        (value as number) >= 1 &&
        (value as number) <= 5
      ) {
        ratings[key] = value as number;
      }
    }
  }

  const experience =
    typeof body.experience === 'string' && body.experience.trim()
      ? body.experience.trim().slice(0, FEEDBACK_TEXT_MAX)
      : null;

  if (Object.keys(ratings).length === 0 && !experience) {
    return NextResponse.json(
      { data: null, error: 'Add a rating or a comment first.' },
      { status: 400 }
    );
  }

  // Unknown songId → store the feedback unlinked rather than reject it.
  let songId: string | null = null;
  if (typeof body.songId === 'string' && body.songId) {
    const song = await prisma.song.findUnique({
      where: { id: body.songId },
      select: { id: true },
    });
    songId = song?.id ?? null;
  }

  try {
    await prisma.feedback.create({ data: { songId, ratings, experience } });
  } catch (err) {
    // P2002 — this song already has feedback.
    if (
      err instanceof Prisma.PrismaClientKnownRequestError &&
      err.code === 'P2002'
    ) {
      return NextResponse.json(
        { data: null, error: 'Thanks — we already have your feedback for this song.' },
        { status: 409 }
      );
    }
    throw err;
  }

  return ok();
}
