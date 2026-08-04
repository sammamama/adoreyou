// Competitor comparison shown on /pricing. Every competitor number here is a
// publicly advertised price checked in August 2026 — keep it that way, and
// update COMPARISON_CHECKED when it is re-checked. An em dash means the
// feature is not advertised by that service, not that it is impossible there.

export const COMPARISON_CHECKED = 'August 2026';

export const COMPARISON_ROWS: {
  label: string;
  ours: string;
  songfinch: string;
  songlorious: string;
}[] = [
  {
    label: 'Price of a full song',
    ours: '$20 USD',
    songfinch: '$179–$199.99',
    songlorious: 'From $180 (2 min), ~$250 (3 min)',
  },
  {
    label: 'How long you wait',
    ours: 'Minutes',
    songfinch: '~7 days standard',
    songlorious: '1–4 days',
  },
  {
    label: 'Cost to get it sooner',
    ours: 'Nothing — there is no queue',
    songfinch: 'Up to +$150 rush',
    songlorious: '+$40–$80 rush',
  },
  {
    label: 'Hear it before you pay',
    ours: 'Yes — 30-second preview of both versions',
    songfinch: 'Paid upfront (only the $29.99 template Instant Song previews first)',
    songlorious: 'Paid upfront',
  },
  {
    label: 'Read and edit the lyrics first',
    ours: 'Yes, free, before a note is recorded',
    songfinch: 'Edits $35 each, full redo $100',
    songlorious: 'Revisions depend on the artist',
  },
  {
    label: 'Versions to choose from',
    ours: 'Two — keep your favorite',
    songfinch: 'One',
    songlorious: 'One',
  },
  {
    label: 'Making it longer',
    ours: '+$9.99 for a third verse, +$12.99 for a fourth',
    songfinch: 'Extra verse +$65.99',
    songlorious: '~+$70 to step up to 3 minutes',
  },
  {
    label: 'Genres',
    ours: '16 to pick from, +$12.99 for a second take in a new one',
    songfinch: "Your assigned artist's style",
    songlorious: "Your assigned artist's style",
  },
  {
    label: 'Languages',
    ours: 'English, Hindi, Dutch',
    songfinch: '—',
    songlorious: '—',
  },
  {
    label: 'Who records it',
    ours: 'AI music models, singing lyrics you approved',
    songfinch: 'A human artist',
    songlorious: 'A human artist',
  },
  {
    label: 'What the recipient gets',
    ours: 'MP3 forever + a private gift page with its own code',
    songfinch: 'MP3 (Spotify release +$49.99)',
    songlorious: 'MP3 (commercial license +$150)',
  },
];
