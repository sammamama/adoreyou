// Every question the site answers, in one place. The per-occasion and
// per-recipient groups are duplicated from their landing pages on purpose —
// this page is the hub someone lands on from the navbar, those pages are what
// rank for the specific query. Only the general and buying questions are
// emitted as FAQPage here, so no Q&A is marked up on two URLs at once.

import type { Metadata } from 'next';
import Link from 'next/link';
import FaqAccordion from '@/components/FaqAccordion';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import Button from '@/components/ui/Button';
import {
  BUYING_FAQS,
  GENERAL_FAQS,
  OCCASION_FAQ_GROUPS,
  RECIPIENT_FAQ_GROUPS,
  type FaqGroup,
} from '@/lib/faqs';

const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

const title = 'FAQ — Custom Song Gifts, Answered';
const description =
  'Every question about AdoreYou custom songs: what they cost, how long they take, whether you hear it before paying, languages, ownership, and what to expect for each occasion and person.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/faq' },
  openGraph: { title, description, url: `${baseUrl}/faq`, type: 'website' },
};

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
      { '@type': 'ListItem', position: 2, name: 'FAQ', item: `${baseUrl}/faq` },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [...GENERAL_FAQS, ...BUYING_FAQS].map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  },
];

function GroupBlock({ group }: { group: FaqGroup }) {
  return (
    <div id={group.id} className="scroll-mt-28">
      <h3 className="font-serif text-2xl">{group.heading}</h3>
      <FaqAccordion items={group.items} className="mt-4 max-w-3xl" />
      <Link
        href={group.href}
        className="mt-4 inline-block text-sm underline underline-offset-4 transition-colors duration-200 hover:text-accent"
      >
        {group.hrefLabel}
      </Link>
    </div>
  );
}

export default function FaqPage() {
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
          <span className="text-ink/60">FAQ</span>
        </nav>

        <header className="mt-6 max-w-3xl">
          <h1 className="font-serif text-4xl leading-tight tracking-tight sm:text-6xl">
            Questions, <span className="italic text-accent">answered</span>
          </h1>
          <p className="mt-6 text-lg text-ink/70">
            What a custom song costs, how long it takes, what happens if you do
            not like it, and what to expect for each occasion and person. Open
            any question to read the answer.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button href="/#occasions">Start a song</Button>
            <span className="text-sm text-ink/50">
              $20 USD · ready in minutes · no shipping
            </span>
          </div>
        </header>

        <section id="general" className="mt-16 scroll-mt-28">
          <h2 className="font-serif text-3xl sm:text-4xl">
            The <span className="italic text-accent">basics</span>
          </h2>
          <FaqAccordion items={GENERAL_FAQS} />
        </section>

        <section id="buying" className="mt-16 scroll-mt-28">
          <h2 className="font-serif text-3xl sm:text-4xl">
            Before you <span className="italic text-accent">buy</span>
          </h2>
          <FaqAccordion items={BUYING_FAQS} />
        </section>

        <section id="by-occasion" className="mt-16 scroll-mt-28">
          <h2 className="font-serif text-3xl sm:text-4xl">
            By <span className="italic text-accent">occasion</span>
          </h2>
          <div className="mt-8 space-y-12">
            {OCCASION_FAQ_GROUPS.map((group) => (
              <GroupBlock key={group.id} group={group} />
            ))}
          </div>
        </section>

        <section id="by-person" className="mt-16 scroll-mt-28">
          <h2 className="font-serif text-3xl sm:text-4xl">
            By <span className="italic text-accent">person</span>
          </h2>
          <div className="mt-8 space-y-12">
            {RECIPIENT_FAQ_GROUPS.map((group) => (
              <GroupBlock key={group.id} group={group} />
            ))}
          </div>
        </section>

        <section className="mt-16 rounded-3xl border border-ink/10 bg-white p-8 text-center sm:p-12">
          <h2 className="font-serif text-3xl sm:text-4xl">
            Still <span className="italic text-accent">deciding</span>?
          </h2>
          <p className="mx-auto mt-3 max-w-md text-ink/60">
            You hear both versions before you pay anything. Nothing is charged
            to write and record the song.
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
