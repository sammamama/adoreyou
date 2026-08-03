// Server wrapper for the homepage: owns the canonical URL and JSON-LD
// structured data (Organization + WebSite + Product + FAQPage). All UI lives
// in HomeClient.

import type { Metadata } from 'next';
import HomeClient from '@/components/HomeClient';
import { HOME_FAQS } from '@/lib/home-content';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

// Profile URLs for the brand, used as schema.org sameAs. These are the main
// signal that tells Google "AdoreYou" is a company and not just the Harry
// Styles lyric — keep it filled in and current.
const SAME_AS: string[] = [];

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'AdoreYou',
    alternateName: 'Adore You',
    url: baseUrl,
    logo: `${baseUrl}/logo.png`,
    description:
      'AdoreYou makes personalized song gifts — original songs written from your memories of someone, recorded and delivered in minutes.',
    email: 'hello@adoreyou.app',
    ...(SAME_AS.length > 0 && { sameAs: SAME_AS }),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'AdoreYou',
    alternateName: 'AdoreYou custom song gifts',
    url: baseUrl,
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: 'AdoreYou custom song',
    description:
      'An original, one-of-a-kind song made from your memories — a personalized gift for birthdays, weddings, anniversaries, and more.',
    brand: { '@type': 'Brand', name: 'AdoreYou' },
    image: `${baseUrl}/logo.png`,
    offers: {
      '@type': 'Offer',
      price: '20',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      url: baseUrl,
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: HOME_FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  },
];

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomeClient />
    </>
  );
}
