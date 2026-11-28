import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import FeedbackForm from '@/components/FeedbackForm';

export const metadata: Metadata = {
  title: 'Feedback',
  description: 'Tell us how your AdoreYou song turned out.',
  robots: { index: false, follow: false },
};

export default async function FeedbackPage({
  searchParams,
}: {
  searchParams: Promise<{ song?: string | string[] }>;
}) {
  const { song } = await searchParams;
  const songId = typeof song === 'string' ? song : undefined;

  return (
    <div className="flex flex-1 flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-2xl flex-1 px-6 pt-28 pb-24 sm:pt-32">
        <h1 className="font-serif text-4xl sm:text-5xl">
          How did we <span className="italic text-accent">do</span>?
        </h1>
        <p className="mt-4 leading-relaxed text-ink/60">
          Four quick ratings and a note if you like. We read every one.
        </p>
        <div className="mt-10">
          <FeedbackForm songId={songId} />
        </div>
      </main>
    </div>
  );
}
