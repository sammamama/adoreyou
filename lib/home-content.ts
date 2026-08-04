// The full set lives on /faq. The homepage shows HOME_FAQ_PREVIEW — the
// questions somebody asks before they have decided anything — and links out
// for the rest.
export const HOME_FAQS: { q: string; a: string }[] = [
  {
    q: 'What is a custom song gift?',
    a: 'A song written about one specific person, from memories you supply. You answer guided questions about them, those answers become original lyrics you can read and edit, and the lyrics are recorded as a full song in a genre you choose. Nobody else has it, and it did not exist before you ordered it.',
  },
  {
    q: 'How much does a personalized song cost?',
    a: 'A song is $20 USD, shown in your local currency at checkout. That includes original lyrics, a full song, two versions to preview, an MP3 download you keep forever, and a gift reveal page. Optional add-ons — a longer song, a second genre — are priced separately at checkout.',
  },
  {
    q: 'Can I hear the song before I pay?',
    a: 'Yes. Both versions are rendered first and you hear a 30-second preview of each in your browser — the real song, with the real lyrics, not a sample. You only pay if one of them is worth giving. Nothing is charged to write or record it.',
  },
  {
    q: "What if I don't like it?",
    a: 'You hear it before you pay, so if neither version lands, you close the tab and nothing is charged. You can also edit the lyrics before recording, which is where most of the fixing happens. Once a song is unlocked it is yours and sales are final, except when a render fails — then we regenerate it or refund you.',
  },
  {
    q: 'Is this a real song or AI-generated?',
    a: 'Both. The lyrics come from your memories and the recording is made by AI music models, so a real, full-length, studio-quality track exists at the end of it — one that is unique to the person it is about and did not exist before you ordered it. No stock track, no template with a name dropped in.',
  },
  {
    q: 'How long does it take to make a song?',
    a: 'A few minutes. There is no queue to wait on, so a gift you remembered the morning of is still doable.',
  },
  {
    q: 'What is a good gift for a friend?',
    a: 'A custom song made from your memories together is a personal, one-of-a-kind gift for a friend. AdoreYou turns your shared stories and inside jokes into an original song for $20 — something they cannot get anywhere else.',
  },
  {
    q: 'What is the best birthday gift?',
    a: 'An original song written about the person is a memorable birthday gift. AdoreYou creates a one-of-a-kind birthday song from your memories, ready to replay every year, starting at $20.',
  },
  {
    q: "What should I get for Mother's Day?",
    a: "A song made just for her is a Mother's Day gift she will not have heard before. AdoreYou turns your memories into an original song for $20 — a keepsake, not just a card.",
  },
  {
    q: 'Can the song be in another language?',
    a: 'Songs can be written and sung in English, Hindi or Dutch.',
  },
  {
    q: 'Do I own the song?',
    a: 'You get an MP3 download that is yours to keep, play, and share. Pay once — there is no subscription and nothing expires.',
  },
];

export const HOME_FAQ_PREVIEW = HOME_FAQS.slice(0, 6);
