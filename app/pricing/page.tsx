import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import PricingComparison from '@/components/PricingComparison';
import PricingSection from '@/components/PricingSection';
import { ADDONS, BASE_PRICE_USD, INCLUDED } from '@/lib/pricing';

const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

export const metadata: Metadata = {
  title: 'Pricing',
  description:
    'One song, one price — $20 USD, shown in your local currency at checkout. Pay once, keep it forever. No subscriptions.',
  alternates: { canonical: '/pricing' },
};

// "How much does a custom song cost" gets asked as often as "what should I
// get them". The offer is the flat $20 song; add-ons stay in the page copy
// and /llms.txt rather than the Offer, so the structured price always matches
// what a buyer is actually charged to get a song.
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'AdoreYou custom song',
  description: `A personalized song written from your memories of one person. Includes: ${INCLUDED.join(
    '; '
  )}. Optional add-ons: ${ADDONS.map((a) => `${a.name} ${a.price}`).join(', ')}.`,
  brand: { '@type': 'Brand', name: 'AdoreYou' },
  image: `${baseUrl}/logo.png`,
  offers: {
    '@type': 'Offer',
    price: String(BASE_PRICE_USD),
    priceCurrency: 'USD',
    availability: 'https://schema.org/InStock',
    url: `${baseUrl}/pricing`,
  },
};

export default function PricingPage() {
  return (
    <div className="flex flex-1 flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-6 pt-28 sm:pt-32">
        <PricingSection />
        <PricingComparison />
      </main>
    </div>
  );
}
