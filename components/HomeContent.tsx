// Server-rendered long-form copy on the homepage. The landing page above it
// is deliberately sparse; this section is what search engines can actually
// read and rank. Plain markup, no motion — it renders identically in the HTML
// payload.

import Link from 'next/link';
import { HOME_FAQS } from '@/lib/home-content';
import { OCCASIONS } from '@/lib/occasions';

export default function HomeContent() {
  return (
    <div className="border-t border-ink/10 pb-24 pt-16">
      <section>
        <h2 className="font-serif text-3xl sm:text-4xl">
          A <span className="italic text-accent">custom song</span>, written
          from your memories
        </h2>
        <div className="mt-6 max-w-3xl space-y-4 text-ink/70">
          <p>
            AdoreYou makes personalized song gifts. You pick the occasion,
            answer guided questions about the person the song is for, and those
            answers become original lyrics — their name, the habit only you have
            noticed, the thing you always say to each other. The lyrics are
            yours to read and edit before a single note is recorded.
          </p>
          <p>
            Then it gets sung. You choose from sixteen genres — pop, acoustic,
            R&amp;B, country, folk, soul, hip-hop, jazz, gospel, Bollywood and
            more — and hear two full versions of your song a few minutes later.
            Keep the one you like. Songs can be written in English, Hinglish, or
            Dutch.
          </p>
          <p>
            One song is $20 USD. That includes the lyrics, the recording, both
            versions to preview, an MP3 download you keep forever, and a private
            gift reveal page the recipient opens with their own 4-digit code.
            Pay once — no subscription, nothing to renew.
          </p>
        </div>
      </section>

      <section className="mt-16">
        <h2 className="font-serif text-3xl sm:text-4xl">
          Song gifts for every <span className="italic text-accent">occasion</span>
        </h2>
        <p className="mt-4 max-w-3xl text-ink/70">
          A personalized song works anywhere a card falls short — and it does
          not need shipping, so it is never too late to order one.
        </p>
        <ul className="mt-8 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
          {OCCASIONS.map((occasion) => (
            <li key={occasion.slug}>
              <Link
                href={`/songs/${occasion.slug}`}
                className="group block border-b border-ink/10 pb-4"
              >
                <span className="font-serif text-xl transition-colors duration-200 group-hover:text-accent">
                  {occasion.name} song
                </span>
                <span className="mt-1 block text-sm text-ink/60">
                  {occasion.description}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16">
        <h2 className="font-serif text-3xl sm:text-4xl">
          Common <span className="italic text-accent">questions</span>
        </h2>
        <dl className="mt-8 max-w-3xl space-y-6">
          {HOME_FAQS.map((faq) => (
            <div key={faq.q} className="border-b border-ink/10 pb-6">
              <dt className="font-serif text-xl">{faq.q}</dt>
              <dd className="mt-2 leading-relaxed text-ink/70">{faq.a}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
