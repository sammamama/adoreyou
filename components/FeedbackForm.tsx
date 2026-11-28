'use client';

// Feedback form — 1–5 star rating per item (lib/feedback.ts) plus one
// optional comment. Used on the Song Ready page and the /feedback page.
// Once submitted, a localStorage flag shows the thank-you state on return.

import { useState, useSyncExternalStore } from 'react';
import Button from '@/components/ui/Button';
import { FEEDBACK_ITEMS, FEEDBACK_TEXT_MAX } from '@/lib/feedback';

const SUBMITTED_KEY = 'adoreyou-feedback-sent';

function StarRating({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number | undefined;
  onChange: (v: number) => void;
}) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
      <span className="text-sm text-ink/70">{label}</span>
      <div role="radiogroup" aria-label={label} className="flex gap-1">
        {[1, 2, 3, 4, 5].map((n) => {
          const filled = value !== undefined && n <= value;
          return (
            <button
              key={n}
              type="button"
              role="radio"
              aria-checked={value === n}
              aria-label={`${n} of 5`}
              onClick={() => onChange(n)}
              className={`rounded p-0.5 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-accent ${
                filled ? 'text-accent' : 'text-ink/15 hover:text-ink/30'
              }`}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
                <path d="M12 2.5l2.94 5.96 6.56.95-4.75 4.63 1.12 6.54L12 17.5l-5.87 3.08 1.12-6.54L2.5 9.41l6.56-.95L12 2.5Z" />
              </svg>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function FeedbackForm({ songId }: { songId?: string }) {
  const [ratings, setRatings] = useState<Record<string, number>>({});
  const [experience, setExperience] = useState('');
  const [website, setWebsite] = useState(''); // honeypot
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  // Read the flag client-side only; server render assumes not sent.
  const alreadySent = useSyncExternalStore(
    () => () => {},
    () => localStorage.getItem(SUBMITTED_KEY) !== null,
    () => false
  );

  const hasInput = Object.keys(ratings).length > 0 || experience.trim() !== '';

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!hasInput || submitting) return;
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ songId, ratings, experience, website }),
      });
      const json = await res.json();
      // 409/429 = already submitted — treat as done.
      if (res.status !== 409 && res.status !== 429 && (!res.ok || json.error)) {
        throw new Error(json.error ?? 'Something went wrong.');
      }
      localStorage.setItem(SUBMITTED_KEY, '1');
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    } finally {
      setSubmitting(false);
    }
  };

  if (done || alreadySent) {
    return (
      <div className="rounded-2xl border border-ink/10 bg-white p-6" role="status">
        <p className="font-serif text-2xl">
          Thank <span className="italic text-accent">you</span>
        </p>
        <p className="mt-2 text-sm text-ink/60">
          Every note helps us make the next song better.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => void submit(e)}
      className="rounded-2xl border border-ink/10 bg-white p-6"
    >
      <div className="space-y-3">
        {FEEDBACK_ITEMS.map((item) => (
          <StarRating
            key={item.key}
            label={item.label}
            value={ratings[item.key]}
            onChange={(v) => setRatings((r) => ({ ...r, [item.key]: v }))}
          />
        ))}
      </div>

      <label className="mt-6 block border-t border-ink/10 pt-6">
        <span className="text-sm font-medium text-ink/70">
          Tell us about your experience
        </span>
        <textarea
          value={experience}
          onChange={(e) => setExperience(e.target.value)}
          maxLength={FEEDBACK_TEXT_MAX}
          rows={4}
          placeholder="Optional"
          className="mt-2 w-full resize-y rounded-2xl border border-ink/15 bg-white px-4 py-3 text-sm text-ink placeholder:text-ink/30 focus:border-accent focus:outline-none"
        />
      </label>

      {/* Honeypot — hidden from people and screen readers, bots fill it. */}
      <input
        type="text"
        name="website"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
      />

      {error && (
        <p className="mt-4 text-sm text-accent" role="alert">
          {error}
        </p>
      )}

      <div className="mt-6 flex justify-end">
        <Button
          type="submit"
          disabled={!hasInput || submitting}
          className={!hasInput || submitting ? 'cursor-not-allowed opacity-40' : ''}
        >
          {submitting ? 'Sending...' : 'Send feedback'}
        </Button>
      </div>
    </form>
  );
}
