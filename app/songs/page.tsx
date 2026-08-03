// Hub page for the occasion landing pages — gives the /songs/* cluster a
// single indexable parent and a crawl path from the sitemap.

import type { Metadata } from 'next';
import Link from 'next/link';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import { OCCASION_SEO } from '@/lib/occasion-seo';
import { OCCASIONS } from '@/lib/occasions';
import { RECIPIENTS } from '@/lib/recipients';

const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

const title = 'Custom Song Gifts For Every Occasion';
const description =
  "Personalized song gifts written from your memories — birthdays, weddings, anniversaries, Mother's Day, Father's Day and more. $20 USD, ready in minutes.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/songs' },
  openGraph: { title, description, url: `${baseUrl}/songs`, type: 'website' },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Custom song gifts by occasion',
  itemListElement: OCCASIONS.map((occasion, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: `Custom ${occasion.name} song`,
    url: `${baseUrl}/songs/${occasion.slug}`,
  })),
};

export default function SongsHubPage() {
  return (
    <div className="flex flex-1 flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />

      <main className="mx-auto w-full max-w-6xl flex-1 px-6 pt-28 sm:pt-32">
        <header className="max-w-3xl">
          <h1 className="font-serif text-4xl leading-tight tracking-tight sm:text-6xl">
            Custom song <span className="italic text-accent">gifts</span>
          </h1>
          <div className="mt-6 space-y-4 text-lg text-ink/70">
            <p>
              A personalized song is written about one specific person, from
              memories you supply. You answer guided questions, those answers
              become original lyrics you can edit, and the lyrics are recorded as
              a full song in a genre you choose.
            </p>
            <p>
              One song is $20 USD and takes a few minutes — no shipping, no
              deadline to miss. Pick the occasion below.
            </p>
          </div>
        </header>

        <ul className="mt-16 grid grid-cols-1 gap-x-10 gap-y-8 pb-16 sm:grid-cols-2">
          {OCCASIONS.map((occasion) => (
            <li key={occasion.slug} className="border-b border-ink/10 pb-6">
              <h2 className="font-serif text-2xl">
                <Link
                  href={`/songs/${occasion.slug}`}
                  className="transition-colors duration-200 hover:text-accent"
                >
                  {occasion.name} song
                </Link>
              </h2>
              <p className="mt-2 leading-relaxed text-ink/70">
                {OCCASION_SEO[occasion.slug].intro[0]}
              </p>
            </li>
          ))}
        </ul>

        <section className="border-t border-ink/10 pb-16 pt-16">
          <h2 className="font-serif text-3xl sm:text-4xl">
            Songs by <span className="italic text-accent">recipient</span>
          </h2>
          <p className="mt-4 max-w-3xl text-ink/70">
            Not sure the occasion is the point? Start from the person instead.
          </p>
          <ul className="mt-8 grid grid-cols-1 gap-x-10 gap-y-4 sm:grid-cols-2">
            {RECIPIENTS.map((recipient) => (
              <li key={recipient.slug} className="border-b border-ink/10 pb-4">
                <Link
                  href={`/songs/for/${recipient.slug}`}
                  className="font-serif text-xl transition-colors duration-200 hover:text-accent"
                >
                  {recipient.h1.replace('A custom song ', 'Song ')}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <Footer />
    </div>
  );
}
