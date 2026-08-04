// FAQ aggregation for /faq — the one page that carries every question the
// site answers anywhere. The per-page FAQs stay where they are (they are what
// those pages rank on); this module only collects them into groups.

import { HOME_FAQS } from '@/lib/home-content';
import { OCCASION_SEO } from '@/lib/occasion-seo';
import { OCCASIONS } from '@/lib/occasions';
import { ADDONS, GIFT_PACKS } from '@/lib/pricing';
import { RECIPIENTS } from '@/lib/recipients';

export type Faq = { q: string; a: string };

export type FaqGroup = {
  id: string;
  heading: string;
  items: Faq[];
  /** Source page the group came from, linked under the accordion. */
  href: string;
  hrefLabel: string;
};

// Lives here rather than in the /gift-ideas page so /faq can reuse it.
export const BUYING_FAQS: Faq[] = [
  {
    q: 'How much does a personalized song cost?',
    a: `A song from AdoreYou is $20 USD, shown in your local currency at checkout. That covers original lyrics written from your memories, a full studio-quality song, two versions to preview, an MP3 download you keep forever, and one gift reveal page. Optional add-ons are priced separately: ${ADDONS.map(
      (a) => `${a.name} ${a.price}`
    ).join(', ')}. Extra gift pages come in packs — ${GIFT_PACKS}. There is no subscription.`,
  },
  {
    q: 'How long does it take to get the song?',
    a: 'A few minutes from start to finish. You answer the prompts, review and edit the lyrics, and two full versions render while you wait. There is no queue and no songwriter to brief, so a gift you remembered the morning of is still doable — and nothing ships, so nothing can arrive late.',
  },
  {
    q: 'Can the song be in a language other than English?',
    a: 'Yes. AdoreYou writes and sings in English, Hinglish — romanized Hindi, so you can read every line before it is recorded — and Dutch.',
  },
  {
    q: 'Do I own the song, and can I play it publicly?',
    a: 'You get an MP3 download that is yours to keep, play, and share for as long as you like — a first dance, a funeral service, a graduation party are all covered. Strictly speaking it is a perpetual personal license rather than ownership of the copyright: what is not covered is making money from it, so selling it, releasing it to Spotify, or scoring an ad is out. You pay once and nothing expires.',
  },
  {
    q: 'Do I have to be good with words to make one?',
    a: 'No. You answer plain questions in plain sentences — "the last time they made you laugh until it hurt", "a small thing they do that means everything" — and the lyrics are written from your answers. You read and edit every line before anything is sung.',
  },
];

export const GENERAL_FAQS: Faq[] = HOME_FAQS;

export const OCCASION_FAQ_GROUPS: FaqGroup[] = OCCASIONS.map((occasion) => {
  const seo = OCCASION_SEO[occasion.slug];
  return {
    id: `occasion-${occasion.slug}`,
    heading: `${occasion.name} songs`,
    items: [{ q: seo.askedAs, a: seo.quickAnswer }, ...seo.faqs],
    href: `/songs/${occasion.slug}`,
    hrefLabel: `More on ${occasion.name.toLowerCase()} songs`,
  };
});

export const RECIPIENT_FAQ_GROUPS: FaqGroup[] = RECIPIENTS.map((recipient) => ({
  id: `for-${recipient.slug}`,
  heading: `Songs for ${recipient.name.toLowerCase()}`,
  items: [
    { q: recipient.askedAs, a: recipient.quickAnswer },
    ...recipient.faqs,
  ],
  href: `/songs/for/${recipient.slug}`,
  hrefLabel: `More on songs for ${recipient.name.toLowerCase()}`,
}));
