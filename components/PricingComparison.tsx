// Side-by-side with the two services people compare us against before buying.
// Server-rendered plain markup so the numbers are in the HTML payload and
// searchable; the table scrolls horizontally on narrow screens.

import { COMPARISON_CHECKED, COMPARISON_ROWS } from '@/lib/comparison';

export default function PricingComparison() {
  return (
    <section className="border-t border-ink/10 pb-24 pt-16">
      <h2 className="text-center font-serif text-3xl sm:text-4xl">
        How we compare to a <span className="italic text-accent">$200 song</span>
      </h2>
      <p className="mx-auto mt-3 max-w-xl text-center text-ink/60">
        Songfinch and Songlorious commission a human artist, so you wait days
        and pay for the studio time. We put the writing in your hands and the
        recording in minutes — and you hear the song before you spend anything.
      </p>

      <div className="mt-10 overflow-x-auto">
        <table className="w-full min-w-[46rem] border-collapse text-left text-sm">
          <thead>
            <tr>
              <th className="w-56 pb-4 pr-4 font-normal text-ink/40">
                <span className="sr-only">Feature</span>
              </th>
              <th className="rounded-t-2xl bg-accent/5 px-5 pb-4 pt-5 font-serif text-lg">
                AdoreYou
              </th>
              <th className="px-5 pb-4 pt-5 font-serif text-lg text-ink/60">
                Songfinch
              </th>
              <th className="px-5 pb-4 pt-5 font-serif text-lg text-ink/60">
                Songlorious
              </th>
            </tr>
          </thead>
          <tbody>
            {COMPARISON_ROWS.map((row) => (
              <tr key={row.label} className="border-t border-ink/10">
                <th
                  scope="row"
                  className="py-4 pr-4 align-top font-normal text-ink/50"
                >
                  {row.label}
                </th>
                <td className="bg-accent/5 px-5 py-4 align-top font-medium">
                  {row.ours}
                </td>
                <td className="px-5 py-4 align-top text-ink/60">
                  {row.songfinch}
                </td>
                <td className="px-5 py-4 align-top text-ink/60">
                  {row.songlorious}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mx-auto mt-6 max-w-2xl text-center text-xs leading-relaxed text-ink/40">
        Songfinch and Songlorious prices are what those services publicly
        advertised as of {COMPARISON_CHECKED}, and can change — check their
        sites for current pricing. An em dash means the feature is not
        advertised, not that it is unavailable. AdoreYou songs are licensed for
        personal, non-commercial use.
      </p>
    </section>
  );
}
