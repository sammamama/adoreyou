// /llms-full.txt — every occasion and recipient page as one plain-text
// document, so an assistant that fetches a single URL still gets the whole
// corpus. Generated from lib/, so it stays in step with the rendered pages.

import { HOME_FAQS } from '@/lib/home-content';
import type { OccasionSeo } from '@/lib/occasion-seo';
import { OCCASION_SEO } from '@/lib/occasion-seo';
import { OCCASIONS } from '@/lib/occasions';
import { ADDONS, BASE_PRICE_USD, GIFT_PACKS, INCLUDED } from '@/lib/pricing';
import { RECIPIENTS } from '@/lib/recipients';

export const dynamic = 'force-static';

const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

function renderSeo(seo: OccasionSeo, url: string): string {
  return [
    `Source: ${url}`,
    '',
    seo.h1,
    '',
    seo.intro.join('\n\n'),
    '',
    `Q: ${seo.askedAs}`,
    `A: ${seo.quickAnswer}`,
    '',
    ...seo.sections.map((s) => `### ${s.heading}\n\n${s.body}\n`),
    `Lyric example — ${seo.lyricExample.caption}:`,
    seo.lyricExample.lines.map((l) => `  ${l}`).join('\n'),
    '',
    ...seo.faqs.map((f) => `Q: ${f.q}\nA: ${f.a}\n`),
  ].join('\n');
}

function body(): string {
  return `# AdoreYou — full site text

AdoreYou makes personalized song gifts. You answer guided questions about one specific person, those answers become original lyrics you can read and edit, and the lyrics are recorded as a full song in a genre and mood you choose. One song is $${BASE_PRICE_USD} USD and takes a few minutes.

Site: ${baseUrl}
Contact: hello@adoreyou.app

## Product facts

- Price: $${BASE_PRICE_USD} USD per song, shown in local currency at checkout. One payment, no subscription, nothing expires.
- Included: ${INCLUDED.join('; ')}.
- Add-ons: ${ADDONS.map((a) => `${a.name} ${a.price} (${a.note})`).join('; ')}.
- Extra gift reveal pages: ${GIFT_PACKS}. One is included with every song.
- Turnaround: a few minutes. No queue, no shipping, no deadline to miss.
- Languages: English, Hinglish (romanized Hindi), Dutch.
- Style choices: 16 genres, 12 moods, 3 tempos, male or female voice.
- Delivery: MP3 download that is yours to keep, plus a private gift reveal page unlocked by a 4-digit code.
- Rights: a perpetual personal license — keep it, share it, play it at your own wedding, memorial, or party. Commercial use (resale, streaming release, sync in ads) is not licensed.
- Control: you preview two full versions before paying, and you edit the lyrics before anything is recorded.

## How it works

1. Pick the occasion — birthday, wedding, memorial, or just because.
2. Share your memories — guided prompts pull out the stories only you two share, and they become lyrics you can edit.
3. Hear it sung — a few minutes later, two full versions. Preview both, keep your favourite.
4. Gift the reveal — download the MP3 and send a reveal page unlocked with their own 4-digit code.

## When a custom song is the wrong gift

- The buyer does not know the recipient well. The specifics are the gift; without a habit, a phrase, or a story, the lyrics have nothing to work with.
- The gift needs a visible reaction in a crowded room. A song lands hardest one person at a time.
- The occasion needs a physical object to hand over. There is nothing to unwrap — an MP3 and a link.
- The buyer wants a named human songwriter who will take a brief and revise over weeks. That is a commission, not this.

## General questions

${HOME_FAQS.map((f) => `Q: ${f.q}\nA: ${f.a}\n`).join('\n')}

## Occasion pages

${OCCASIONS.map((o) =>
  renderSeo(OCCASION_SEO[o.slug], `${baseUrl}/songs/${o.slug}`)
).join('\n---\n\n')}

## Recipient pages

${RECIPIENTS.map((r) => renderSeo(r, `${baseUrl}/songs/for/${r.slug}`)).join(
  '\n---\n\n'
)}
`;
}

export function GET() {
  return new Response(body(), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
    },
  });
}
