// Indexable landing page per occasion. The /create funnel is noindex by
// design (thin, stateful UI), so this is the page search engines get: long-form
// copy, FAQ, and a CTA into /create/[occasion].

import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import FaqAccordion from '@/components/FaqAccordion';
import Footer from '@/components/Footer';
import HowItWorks from '@/components/HowItWorks';
import Navbar from '@/components/Navbar';
import QuickAnswer from '@/components/QuickAnswer';
import Button from '@/components/ui/Button';
import { OCCASION_SEO } from '@/lib/occasion-seo';
import { getOccasion, OCCASIONS } from '@/lib/occasions';

const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

export function generateStaticParams() {
  return OCCASIONS.map((o) => ({ occasion: o.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ occasion: string }>;
}): Promise<Metadata> {
  const { occasion: slug } = await params;
  const occasion = getOccasion(slug);
  if (!occasion) return {};
  const seo = OCCASION_SEO[occasion.slug];

  return {
    title: seo.metaTitle,
    description: seo.metaDescription,
    alternates: { canonical: `/songs/${slug}` },
    openGraph: {
      title: seo.metaTitle,
      description: seo.metaDescription,
      url: `${baseUrl}/songs/${slug}`,
      type: 'website',
    },
  };
}

export default async function OccasionLandingPage({
  params,
}: {
  params: Promise<{ occasion: string }>;
}) {
  const { occasion: slug } = await params;
  const occasion = getOccasion(slug);
  if (!occasion) notFound();

  const seo = OCCASION_SEO[occasion.slug];
  const url = `${baseUrl}/songs/${occasion.slug}`;
  const related = OCCASIONS.filter((o) => o.slug !== occasion.slug).slice(0, 4);

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Custom songs',
          item: `${baseUrl}/songs`,
        },
        { '@type': 'ListItem', position: 3, name: `${occasion.name} song`, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: `Custom ${occasion.name} song`,
      description: seo.metaDescription,
      brand: { '@type': 'Brand', name: 'AdoreYou' },
      image: `${baseUrl}/logo.png`,
      offers: {
        '@type': 'Offer',
        price: '20',
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        url,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      // askedAs leads: it is the phrasing people actually type, and its answer
      // is the one written to stand on its own when quoted.
      mainEntity: [{ q: seo.askedAs, a: seo.quickAnswer }, ...seo.faqs].map(
        (faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: { '@type': 'Answer', text: faq.a },
        })
      ),
    },
  ];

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
          <Link href="/songs" className="hover:text-ink/70">
            Custom songs
          </Link>
          <span aria-hidden> / </span>
          <span className="text-ink/60">{occasion.name}</span>
        </nav>

        <header className="mt-6 max-w-3xl">
          <h1 className="font-serif text-4xl leading-tight tracking-tight sm:text-6xl">
            {seo.h1}
          </h1>
          <div className="mt-6 space-y-4 text-lg text-ink/70">
            {seo.intro.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button href={`/create/${occasion.slug}`}>
              Create the {occasion.name} song
            </Button>
            <span className="text-sm text-ink/50">$20 USD · ready in minutes</span>
          </div>
        </header>

        <QuickAnswer question={seo.askedAs} answer={seo.quickAnswer} />

        <figure className="mt-16 max-w-2xl border-l-2 border-accent/40 pl-6">
          <blockquote className="space-y-1 font-serif text-2xl italic leading-snug">
            {seo.lyricExample.lines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </blockquote>
          <figcaption className="mt-4 text-sm text-ink/40">
            {seo.lyricExample.caption}
          </figcaption>
        </figure>

        <div className="mt-16 grid max-w-5xl grid-cols-1 gap-10 sm:grid-cols-2">
          {seo.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-serif text-2xl">{section.heading}</h2>
              <p className="mt-3 leading-relaxed text-ink/70">{section.body}</p>
            </section>
          ))}
        </div>

        <div className="mt-16">
          <HowItWorks />
        </div>

        <section className="border-t border-ink/10 pt-16">
          <h2 className="font-serif text-3xl sm:text-4xl">
            {occasion.name} song{' '}
            <span className="italic text-accent">questions</span>
          </h2>
          <FaqAccordion items={seo.faqs} />
        </section>

        <section className="mt-16 rounded-3xl border border-ink/10 bg-white p-8 text-center sm:p-12">
          <h2 className="font-serif text-3xl sm:text-4xl">
            Write their <span className="italic text-accent">song</span>
          </h2>
          <p className="mx-auto mt-3 max-w-md text-ink/60">
            {occasion.description} $20 USD, two versions to preview, and an MP3
            that is yours to keep.
          </p>
          <div className="mt-8">
            <Button href={`/create/${occasion.slug}`}>
              Create the {occasion.name} song
            </Button>
          </div>
        </section>

        <section className="mt-16 pb-8">
          <h2 className="font-serif text-2xl">Other occasions</h2>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-ink/60">
            {related.map((other) => (
              <li key={other.slug}>
                <Link
                  href={`/songs/${other.slug}`}
                  className="underline underline-offset-4 transition-colors duration-200 hover:text-ink"
                >
                  {other.name} song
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
