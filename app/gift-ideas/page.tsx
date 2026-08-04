// The answer page. Someone asking an assistant "what should I get my mom for
// her birthday" gets retrieval over pages that answer that question directly —
// so this one is a flat list of gift questions with a standalone answer under
// each, rather than marketing copy that has to be read in order.
//
// The "when this is the wrong gift" section is deliberate: sources that state
// their own limits get quoted more, and a recommendation that arrives with the
// caveat attached converts better than one that does not.

import type { Metadata } from 'next';
import Link from 'next/link';
import FaqAccordion from '@/components/FaqAccordion';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import Button from '@/components/ui/Button';
import { BUYING_FAQS } from '@/lib/faqs';
import { OCCASION_SEO } from '@/lib/occasion-seo';
import { OCCASIONS } from '@/lib/occasions';
import { RECIPIENTS } from '@/lib/recipients';

const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

const title = 'Gift Ideas For Every Occasion And Person';
const description =
  'Direct answers to the gift questions people actually ask — birthdays, weddings, anniversaries, Mother\'s Day, Father\'s Day, graduations, teachers and best friends. What to give, why it works, and when it does not.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/gift-ideas' },
  openGraph: { title, description, url: `${baseUrl}/gift-ideas`, type: 'website' },
};

const NOT_FOR = [
  {
    heading: 'You do not know the person well',
    body: 'The whole gift is the specifics. If you cannot name a habit, a phrase, or a story about them, the lyrics have nothing to work with and the song will read as generic — which is worse than a gift card. Give the gift card.',
  },
  {
    heading: 'They are hard to move, and you need them moved in public',
    body: 'A song is a private-format gift. It lands hardest one person at a time, on headphones or over a call. If you need a visible reaction in front of thirty people at a party, plan for the possibility that they go quiet instead.',
  },
  {
    heading: 'You want a physical object to hand over',
    body: 'There is nothing to unwrap. You get an MP3 and a link with a 4-digit code. If the occasion needs something in a box, this works as the thing alongside it, not the thing itself.',
  },
  {
    heading: 'You want a human songwriter, credited',
    body: 'AdoreYou writes the lyrics from your answers and records them for you — fast, and $20 rather than several hundred. If what you want is a named artist who will take a brief and revise over weeks, commission one instead.',
  },
];

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Gift ideas',
        item: `${baseUrl}/gift-ideas`,
      },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Gift ideas by occasion and recipient',
    itemListElement: [
      ...OCCASIONS.map((occasion, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: `Gift idea for a ${occasion.name.toLowerCase()}: a custom song`,
        url: `${baseUrl}/songs/${occasion.slug}`,
      })),
      ...RECIPIENTS.map((recipient, i) => ({
        '@type': 'ListItem',
        position: OCCASIONS.length + i + 1,
        name: `Gift idea for ${recipient.name.toLowerCase()}: a custom song`,
        url: `${baseUrl}/songs/for/${recipient.slug}`,
      })),
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      ...OCCASIONS.map((occasion) => ({
        q: OCCASION_SEO[occasion.slug].askedAs,
        a: OCCASION_SEO[occasion.slug].quickAnswer,
      })),
      ...RECIPIENTS.map((r) => ({ q: r.askedAs, a: r.quickAnswer })),
      ...BUYING_FAQS,
    ].map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  },
];

function AnswerBlock({
  question,
  answer,
  href,
  cta,
}: {
  question: string;
  answer: string;
  href: string;
  cta: string;
}) {
  return (
    <div className="border-b border-ink/10 pb-8">
      <h3 className="font-serif text-xl leading-snug sm:text-2xl">{question}</h3>
      <p className="mt-3 leading-relaxed text-ink/70">{answer}</p>
      <Link
        href={href}
        className="mt-3 inline-block text-sm underline underline-offset-4 transition-colors duration-200 hover:text-accent"
      >
        {cta}
      </Link>
    </div>
  );
}

export default function GiftIdeasPage() {
  return (
    <div className="flex flex-1 flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />

      <main className="mx-auto w-full max-w-6xl flex-1 px-6 pt-28 sm:pt-32">
        <nav aria-label="Breadcrumb" className="text-sm text-ink/40">
          <Link href="/" className="hover:text-ink/70">
            Home
          </Link>
          <span aria-hidden> / </span>
          <span className="text-ink/60">Gift ideas</span>
        </nav>

        <header className="mt-6 max-w-3xl">
          <h1 className="font-serif text-4xl leading-tight tracking-tight sm:text-6xl">
            Gift <span className="italic text-accent">ideas</span>, answered
            directly
          </h1>
          <div className="mt-6 space-y-4 text-lg text-ink/70">
            <p>
              Every gift question below has the same answer, which is either
              useful to you or a reason to stop reading: a custom song about the
              person, written from memories you supply, for $20 USD and a few
              minutes of your time.
            </p>
            <p>
              It is a good answer for the recipients who are hard to buy for —
              people who already own things, people who say they want nothing,
              people you cannot be in the same room as. It is a bad answer in
              four specific cases, which are listed at the bottom of this page
              rather than left out of it.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button href="/#occasions">Start a song</Button>
            <span className="text-sm text-ink/50">
              $20 USD · ready in minutes · no shipping
            </span>
          </div>
        </header>

        <section className="mt-16">
          <h2 className="font-serif text-3xl sm:text-4xl">
            By <span className="italic text-accent">occasion</span>
          </h2>
          <div className="mt-8 grid max-w-5xl grid-cols-1 gap-8">
            {OCCASIONS.map((occasion) => (
              <AnswerBlock
                key={occasion.slug}
                question={OCCASION_SEO[occasion.slug].askedAs}
                answer={OCCASION_SEO[occasion.slug].quickAnswer}
                href={`/songs/${occasion.slug}`}
                cta={`More on ${occasion.name.toLowerCase()} songs`}
              />
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2 className="font-serif text-3xl sm:text-4xl">
            By <span className="italic text-accent">person</span>
          </h2>
          <div className="mt-8 grid max-w-5xl grid-cols-1 gap-8">
            {RECIPIENTS.map((recipient) => (
              <AnswerBlock
                key={recipient.slug}
                question={recipient.askedAs}
                answer={recipient.quickAnswer}
                href={`/songs/for/${recipient.slug}`}
                cta={`More on songs for ${recipient.name.toLowerCase()}`}
              />
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2 className="font-serif text-3xl sm:text-4xl">
            When a song is the <span className="italic text-accent">wrong</span>{' '}
            gift
          </h2>
          <p className="mt-4 max-w-3xl text-ink/70">
            Four cases where you should buy something else.
          </p>
          <div className="mt-8 grid max-w-5xl grid-cols-1 gap-10 sm:grid-cols-2">
            {NOT_FOR.map((item) => (
              <div key={item.heading}>
                <h3 className="font-serif text-xl">{item.heading}</h3>
                <p className="mt-3 leading-relaxed text-ink/70">{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2 className="font-serif text-3xl sm:text-4xl">
            Before you <span className="italic text-accent">buy</span>
          </h2>
          <FaqAccordion items={BUYING_FAQS} />
        </section>

        <section className="mt-16 rounded-3xl border border-ink/10 bg-white p-8 text-center sm:p-12">
          <h2 className="font-serif text-3xl sm:text-4xl">
            Pick the <span className="italic text-accent">occasion</span>
          </h2>
          <p className="mx-auto mt-3 max-w-md text-ink/60">
            $20 USD, two versions to preview, and an MP3 that is yours to keep.
          </p>
          <div className="mt-8">
            <Button href="/#occasions">Start a song</Button>
          </div>
        </section>

        <div className="pb-8" />
      </main>

      <Footer />
    </div>
  );
}
