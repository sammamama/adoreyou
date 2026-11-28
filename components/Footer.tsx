// Site footer — extracted from HomeClient so the /songs landing pages share
// it. Carries sitewide internal links to every occasion landing page.

import Link from 'next/link';
import { OCCASIONS } from '@/lib/occasions';
import { RECIPIENTS } from '@/lib/recipients';

const linkClass =
  'underline underline-offset-4 transition-colors duration-200 hover:text-ink/70';

export default function Footer() {
  return (
    <footer className="mx-auto w-full max-w-6xl px-6 py-12 text-sm text-ink/40">
      <div className="grid grid-cols-1 gap-8 border-b border-ink/10 pb-8 sm:grid-cols-2">
        <nav aria-label="Song occasions">
          <h2 className="font-serif text-base text-ink/60">
            Custom songs by occasion
          </h2>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
            {OCCASIONS.map((occasion) => (
              <li key={occasion.slug}>
                <Link href={`/songs/${occasion.slug}`} className={linkClass}>
                  {occasion.name} song
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Song recipients">
          <h2 className="font-serif text-base text-ink/60">
            Custom songs by recipient
          </h2>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
            {RECIPIENTS.map((recipient) => (
              <li key={recipient.slug}>
                <Link href={`/songs/for/${recipient.slug}`} className={linkClass}>
                  Song for {recipient.name.toLowerCase()}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <span>AdoreYou — songs for the people you love</span>
        <span className="flex flex-wrap items-center gap-4">
          <Link href="/gift-ideas" className={linkClass}>
            Gift ideas
          </Link>
          <Link href="/how-it-works" className={linkClass}>
            How it works
          </Link>
          <Link href="/pricing" className={linkClass}>
            Pricing
          </Link>
          <Link href="/privacy" className={linkClass}>
            Privacy
          </Link>
          <Link href="/terms" className={linkClass}>
            Terms
          </Link>
          <Link href="/my-songs" className={linkClass}>
            Find my songs
          </Link>
          <Link href="/feedback" className={linkClass}>
            Feedback
          </Link>
        </span>
      </div>
    </footer>
  );
}
