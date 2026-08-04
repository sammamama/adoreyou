import type { Metadata } from 'next';
import HowItWorks from '@/components/HowItWorks';
import Navbar from '@/components/Navbar';

const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

export const metadata: Metadata = {
  title: 'How it works',
  description:
    'Pick the occasion, share your memories, hear it sung, gift the reveal — how AdoreYou turns your stories into an original song.',
  alternates: { canonical: '/how-it-works' },
};

// HowTo mirrors the STEPS rendered by <HowItWorks />. It is the answer to
// "how do I make someone a custom song", which is the other half of the gift
// question — people who have decided on a song still ask how it is done.
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to make a custom song gift',
  description:
    'Turn your memories of one person into an original song, recorded and delivered in minutes.',
  totalTime: 'PT10M',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '20' },
  step: [
    {
      '@type': 'HowToStep',
      name: 'Pick the occasion',
      text: 'Birthday, wedding, memorial, or just because — choose the moment the song is for. The occasion decides which prompts you are asked and the mood the song defaults to.',
      url: `${baseUrl}/how-it-works#how-it-works`,
    },
    {
      '@type': 'HowToStep',
      name: 'Share your memories',
      text: 'Guided prompts pull out the stories only you two share — the inside joke, the habit, the thing you always say to each other. Those answers are written into lyrics you can read and edit.',
      url: `${baseUrl}/how-it-works#how-it-works`,
    },
    {
      '@type': 'HowToStep',
      name: 'Hear it sung',
      text: 'A few minutes later, two full versions of the song in the genre, mood and tempo you picked. Preview both and keep your favourite.',
      url: `${baseUrl}/how-it-works#how-it-works`,
    },
    {
      '@type': 'HowToStep',
      name: 'Gift the reveal',
      text: 'Download the MP3 to keep, and send a private reveal page unlocked with their own 4-digit code.',
      url: `${baseUrl}/how-it-works#how-it-works`,
    },
  ],
};

export default function HowItWorksPage() {
  return (
    <div className="flex flex-1 flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-6 pt-28 sm:pt-32">
        <HowItWorks />
      </main>
    </div>
  );
}
