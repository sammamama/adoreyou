// Server wrapper for the homepage: owns the canonical URL and JSON-LD
// structured data (Organization + WebSite + Product + FAQPage). All UI lives
// in HomeClient.

import type { Metadata } from 'next';
import HomeClient from '@/components/HomeClient';
import { HOME_FAQ_PREVIEW } from '@/lib/home-content';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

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
    knowsAbout: [
      'personalized song gifts',
      'custom songs written from personal memories',
      'birthday gift ideas',
      'wedding first dance songs',
      'anniversary gift ideas',
      "Mother's Day gifts",
      "Father's Day gifts",
      'graduation gifts',
      'memorial and tribute songs',
      'gifts for a best friend',
      "Valentine's Day gifts",
      'teacher appreciation gifts',
    ],
    ...(SAME_AS.length > 0 && { sameAs: SAME_AS }),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'AdoreYou',
    alternateName: 'AdoreYou custom song gifts',
    url: baseUrl,
    description:
      'Personalized song gifts written from your memories of one person — $20 USD, ready in minutes, delivered as an MP3 and a private gift reveal page.',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: 'AdoreYou custom song',
    description:
      'An original, personalized song made from your memories — a personalized gift for birthdays, weddings, anniversaries, and more.',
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
    mainEntity: HOME_FAQ_PREVIEW.map((faq) => ({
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
