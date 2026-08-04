// Recipient landing pages (/songs/for/[recipient]). Deliberately a different
// angle from the occasion pages in lib/occasion-seo.ts: occasion pages are
// about the event, these are about the person and what is hard to say to them.
// Keeping the angles separate is what stops Google treating /songs/for/mom and
// /songs/mothers-day as duplicates and filtering one out.

import type { OccasionSlug } from '@/types';
import type { OccasionSeo } from '@/lib/occasion-seo';

export interface Recipient extends OccasionSeo {
  slug: string;
  /** Display name, e.g. "Mom". Used in breadcrumbs and internal links. */
  name: string;
  /** Which create-funnel occasion the CTA sends people into. */
  occasion: OccasionSlug;
}

export const RECIPIENTS: Recipient[] = [
  {
    slug: 'mom',
    name: 'Mom',
    occasion: 'mothers-day',
    h1: 'A custom song for your mom',
    metaTitle: 'Custom Song For Mom — Personalized Song Gift',
    metaDescription:
      'Write your mom an original song from your own memories of her. Personalized lyrics, sung in the genre you pick, MP3 download. From $20.',
    askedAs: 'What is a good personalized gift for mom?',
    quickAnswer:
      'A custom song about her from AdoreYou. Mothers are the hardest people to buy for and the easiest people to write about — you have decades of material, and a song is one of the few gifts a mother cannot deflect, because she cannot tell you she already had one. You answer guided questions, edit the lyrics, and pick the genre; it costs $20 USD and takes a few minutes. It can be sung in English, Hinglish (romanized Hindi), or Dutch, and works equally for grandmothers, stepmothers, and whoever actually did the raising.',
    intro: [
      'Mothers are the hardest people to buy for and the easiest people to write about. You have decades of material — the phrase she has said to you your whole life, the thing she does that you did not notice until you moved out, the meal that is simply her.',
      'A song is one of the few gifts a mother cannot deflect. She can tell you she did not need anything. She cannot tell you she already had one of these.',
    ],
    sections: [
      {
        heading: 'What to actually put in it',
        body: 'Resist the summary. "The best mum in the world" is what everyone writes and it is why nobody cries at it. Write down the specific sentence she says before hanging up the phone, the way she checks on everyone without announcing it, the thing she still keeps in a drawer. Those are the lines that land.',
      },
      {
        heading: 'If you are not good at saying things out loud',
        body: 'Most people are not, and with mothers especially the sentiment tends to arrive as a joke or not at all. Answering plain questions is much easier than making a speech — you supply the detail, and the lyrics say the part you would not say to her face.',
      },
      {
        heading: 'In the language she thinks in',
        body: 'Songs can be written and sung in English, Hinglish — romanized Hindi, so you can read every line before it is recorded — or Dutch. For a mother who raised you in one language and dreams in another, that difference is not small.',
      },
    ],
    lyricExample: {
      caption: 'From a song written for a mother of three',
      lines: [
        'You ate the burnt one every single time,',
        'said you liked it that way, and we believed you for years —',
        'we know now, Ma. We know.',
      ],
    },
    faqs: [
      {
        q: 'What is a good personalized gift for mom?',
        a: 'A song written about her specifically. You answer guided questions about your mother, those answers become original lyrics you can edit, and the song is recorded in a genre you choose. It costs $20 and takes a few minutes.',
      },
      {
        q: 'Can I make one for a grandmother or stepmother?',
        a: 'Yes. You enter the relationship yourself and the lyrics are written about that person — grandmothers, stepmothers, mothers-in-law, and whoever actually raised you all work.',
      },
      {
        q: 'Does it have to be for a particular occasion?',
        a: "No. Mother's Day and her birthday are the common ones, but a song that arrives on an ordinary day is arguably the stronger version of the gesture.",
      },
    ],
  },

  {
    slug: 'dad',
    name: 'Dad',
    occasion: 'fathers-day',
    h1: 'A custom song for your dad',
    metaTitle: 'Custom Song For Dad — Personalized Song Gift',
    metaDescription:
      'An original song written about your dad, from your own memories. Personalized lyrics, your choice of genre, MP3 download. From $20.',
    askedAs: 'What do you get a dad who says he does not want anything?',
    quickAnswer:
      'A custom song about him from AdoreYou. Most fathers are given the same four gifts on rotation for thirty years; a song breaks the pattern because it is not an object and because it says something a lot of families never get around to saying. Sixteen genres, so you can pick what he actually listens to rather than a generic ballad. $20 USD, a few minutes to make, delivered as an MP3 plus a private reveal page. Stepdads, grandads, and father figures all work — you set the relationship yourself.',
    intro: [
      'Most fathers are given the same four gifts on rotation for thirty years. A song breaks the pattern for the obvious reason that it is not an object, and for a less obvious one: it says something that a lot of families never get around to saying.',
      'You answer questions about him. The lyrics do the part that is hard.',
    ],
    sections: [
      {
        heading: 'Dads respond to specifics, not sentiment',
        body: 'A song that opens with how much he means to you will get a nod. A song that mentions the exact thing he says every time he drives you to the airport will get something else entirely. Put in the real detail — the habit, the phrase, the thing he did once and never mentioned again.',
      },
      {
        heading: 'The things that did not get said',
        body: 'A lot of what fathers do goes unacknowledged in both directions. The prompts for this ask what he taught you without meaning to and what he would be embarrassed you remembered — which is usually where the actual song is.',
      },
      {
        heading: 'Stepdads, grandads, father figures',
        body: 'You set the relationship yourself, so the song is written about the man you actually mean, whether or not he has the title.',
      },
    ],
    lyricExample: {
      caption: 'From a song written for a father by his daughter',
      lines: [
        'You still check the oil before I drive back,',
        'like the road is something you can argue with —',
        'I let you. I always let you.',
      ],
    },
    faqs: [
      {
        q: 'What do you get a dad who says he does not want anything?',
        a: 'Something he cannot return and would never have bought himself. A custom song about him costs $20, arrives as an MP3 plus a private reveal page, and takes a few minutes to make.',
      },
      {
        q: 'Can I choose the style of music?',
        a: 'Yes. There are sixteen genres — country, soft rock, soul, folk, jazz, hip-hop and more — so you can pick whatever he actually listens to rather than a generic ballad.',
      },
      {
        q: 'Can I make it about a stepdad or grandfather?',
        a: 'Yes. Enter the relationship you mean and the lyrics are written to match.',
      },
    ],
  },

  {
    slug: 'girlfriend',
    name: 'Your girlfriend',
    occasion: 'just-because',
    h1: 'A custom song for your girlfriend',
    metaTitle: 'Custom Song For Your Girlfriend — Love Song',
    metaDescription:
      'Write your girlfriend an original love song from your own story. Personalized lyrics, your choice of genre, ready in minutes. From $20.',
    askedAs: 'What is a good gift for a girlfriend, or how do I write her a song?',
    quickAnswer:
      'A custom love song about her from AdoreYou. Playing someone a song that reminds you of them is a gesture; playing them a song that is about them is a different category of thing. You do not write it yourself — you answer guided questions about her and the two of you, and the lyrics come back for you to read and edit before anything is sung. $20 USD, ready in minutes, delivered as an MP3 plus a private reveal page with its own 4-digit code. It works at three months as well as at ten years.',
    intro: [
      'Playing someone a song that reminds you of them is a gesture. Playing them a song that is about them is a different category of thing entirely.',
      'You answer questions about her and about the two of you. Those answers become original lyrics you can read and edit, then get recorded as a full song in whatever genre fits.',
    ],
    sections: [
      {
        heading: 'It does not need to be an occasion',
        body: 'Birthdays and Valentine’s Day both work, but a song that turns up on a day with nothing attached to it is harder to explain away and therefore lands harder. There is no shipping and no deadline, so the timing is entirely yours.',
      },
      {
        heading: 'Specific beats romantic',
        body: 'Grand statements are the easy part and they are also the forgettable part. The line about how she says your name when she is annoyed, or the terrible restaurant you both defend, will do more work than any sentence containing the word "forever".',
      },
      {
        heading: 'You do not have to be a writer',
        body: 'You answer plain questions in plain sentences. Nothing is recorded until you have read the lyrics and changed anything you want changed.',
      },
    ],
    lyricExample: {
      caption: 'From a song written for a girlfriend of eighteen months',
      lines: [
        'You text me the same photo of the same dog every week,',
        'and I have saved every single one —',
        'that is the whole confession, really.',
      ],
    },
    faqs: [
      {
        q: 'How do I write a song for my girlfriend?',
        a: 'You do not write it yourself. You answer guided questions about her and your relationship, and the lyrics are written from your answers. You can edit every line before it is sung.',
      },
      {
        q: 'What if we have not been together long?',
        a: 'That is fine and it does not make the song thinner. The prompts ask what you have noticed and when you knew, which works at three months as well as at ten years.',
      },
      {
        q: 'How do I give it to her?',
        a: 'You get an MP3 to keep and a private reveal page with its own 4-digit code. Send the link, give her the code, and let her open it herself.',
      },
    ],
  },

  {
    slug: 'boyfriend',
    name: 'Your boyfriend',
    occasion: 'just-because',
    h1: 'A custom song for your boyfriend',
    metaTitle: 'Custom Song For Your Boyfriend — Love Song',
    metaDescription:
      'An original love song written about your boyfriend, from your own memories. Personalized lyrics, sixteen genres, MP3 download. From $20.',
    askedAs: 'What is a good personalized gift for a boyfriend?',
    quickAnswer:
      'A custom song about him from AdoreYou. Men are badly served by the gift industry, which mostly offers socks, whisky stones, and things with their initials on — a song is none of those, and the effort is visible in the object itself because the specifics could only have come from you. It does not have to be earnest: put the running joke in, then let one honest line land after the laugh. $20 USD, sixteen genres, two full versions to preview, ready in a few minutes.',
    intro: [
      'Men are notoriously badly served by the gift industry, which mostly offers them socks, whisky stones, and things with their initials on. A song about him is none of those.',
      'It is also one of the few gifts where the effort is visible in the object itself — the specifics could only have come from you.',
    ],
    sections: [
      {
        heading: 'Funny is allowed',
        body: 'A song for a boyfriend does not have to be earnest the whole way through, and it is usually better if it is not. Put the bit in. The running joke, the thing he is inexplicably proud of, the incident you are both still arguing about — sincerity lands harder when it arrives after a laugh.',
      },
      {
        heading: 'Pick a genre he would actually play',
        body: 'Sixteen to choose from — hip-hop, indie, soft rock, R&B, country, lo-fi. Matching what he listens to matters more than picking something conventionally romantic.',
      },
      {
        heading: 'No occasion required',
        body: 'Works for his birthday, an anniversary, or a completely ordinary week. Nothing ships, so nothing can arrive late.',
      },
    ],
    lyricExample: {
      caption: 'From a song written for a boyfriend',
      lines: [
        'You have explained the offside rule to me four times,',
        'and I will let you do it again tonight —',
        'that is what this is. That is the whole song.',
      ],
    },
    faqs: [
      {
        q: 'What is a good personalized gift for a boyfriend?',
        a: 'Something built from your specific relationship rather than bought off a shelf. A custom song costs $20, uses your own memories as lyrics, and is recorded in a genre you pick.',
      },
      {
        q: 'Can the song be funny rather than romantic?',
        a: 'Yes. You choose the mood and the genre, and the prompts are answered in your own words — a song built mostly from inside jokes is a completely valid version of this.',
      },
      {
        q: 'How long does it take?',
        a: 'A few minutes. You will hear two full versions and keep the one you prefer.',
      },
    ],
  },

  {
    slug: 'wife',
    name: 'Your wife',
    occasion: 'just-because',
    h1: 'A custom song for your wife',
    metaTitle: 'Custom Song For Your Wife — Personalized Gift',
    metaDescription:
      'An original song written for your wife from your years together. Personalized lyrics, your choice of genre, MP3 download. From $20.',
    askedAs: 'What is a good gift for a wife who has everything?',
    quickAnswer:
      'A custom song about her from AdoreYou. After enough years the gift problem stops being about money and starts being about ideas — she has the jewellery and does not need another candle, and what she has not had is a song about her. It is written from the specific marriage you have, so it cannot be bought twice. The good material is the ordinary years: the bad kitchen, the argument that is now a running joke, the thing she does every morning without noticing. $20 USD, ready in minutes.',
    intro: [
      'After enough years the gift problem stops being about money and starts being about ideas. She has the jewellery. She does not need another candle. What she has not had is a song about her.',
      'It is written from the specific marriage you have, which means it did not exist before you ordered it and cannot exist for anyone else.',
    ],
    sections: [
      {
        heading: 'The ordinary years are the good material',
        body: 'Not the wedding and not the holidays. The bad kitchen, the argument that is now a running joke, the thing she does every single morning without noticing. Long marriages are built out of repetition, and repetition is what songs are actually good at.',
      },
      {
        heading: 'Anniversary, birthday, or a Tuesday',
        body: 'The obvious occasions work. So does a day with nothing attached, which after a couple of decades is arguably the more surprising option.',
      },
      {
        heading: 'What she gets',
        body: 'An MP3 you both keep, and a private reveal page with its own 4-digit code if you would rather hand her a link than a file.',
      },
    ],
    lyricExample: {
      caption: 'From a song written for a wife of twenty-two years',
      lines: [
        'You still hum the wrong words to the same song,',
        'twenty-two years and you have never once looked them up —',
        'do not. I would not know the house without it.',
      ],
    },
    faqs: [
      {
        q: 'What is a good gift for a wife who has everything?',
        a: 'Something that cannot be bought twice. A custom song is written from your own marriage, costs $20, and is not a product she could receive from anyone else.',
      },
      {
        q: 'Can I use it for our anniversary?',
        a: 'Yes. Anniversary is one of the occasions available, and the prompts for it are curated around accumulated history rather than a single event.',
      },
      {
        q: 'Can I edit the lyrics first?',
        a: 'Yes. You read and change the lyrics before anything is recorded.',
      },
    ],
  },

  {
    slug: 'husband',
    name: 'Your husband',
    occasion: 'just-because',
    h1: 'A custom song for your husband',
    metaTitle: 'Custom Song For Your Husband — Song Gift',
    metaDescription:
      'An original song written about your husband, from your years together. Personalized lyrics, sixteen genres, MP3 download. From $20.',
    askedAs: 'What do you get a husband who wants nothing?',
    quickAnswer:
      'A custom song about him from AdoreYou. Husbands are the demographic most likely to say they genuinely do not want anything and most likely to mean it, which makes the object-shaped gift a losing game. The prompts are good at the things he does not know you noticed — the habit you never mentioned, the thing he did during a bad year and has probably forgotten. $20 USD, sixteen genres and twelve moods, and it renders in minutes as a link and an MP3, so no package turns up at the house to explain.',
    intro: [
      'Husbands are the demographic most likely to say they genuinely do not want anything, and the most likely to mean it. That makes the object-shaped gift a losing game and a song a reasonable alternative.',
      'Written from your own history, in a genre he would actually put on.',
    ],
    sections: [
      {
        heading: 'The things he does not know you noticed',
        body: 'The prompts are good at this specifically — the habit you have never mentioned, the thing he did during a bad year that he has probably forgotten. Marriages accumulate a lot of unremarked-on evidence, and a song is a decent place to put it.',
      },
      {
        heading: 'Keep it in his register',
        body: 'Sixteen genres, twelve moods. A song that is funny for two verses and serious for one will get further with most husbands than three verses of sincerity.',
      },
      {
        heading: 'Nothing to ship, nothing to hide',
        body: 'It renders in minutes and arrives as a link and an MP3, so there is no package turning up at the house to explain.',
      },
    ],
    lyricExample: {
      caption: 'From a song written for a husband',
      lines: [
        'You fixed the door instead of saying it,',
        'fixed the car, fixed the year, said nothing at all —',
        'I have been listening the whole time.',
      ],
    },
    faqs: [
      {
        q: 'What do you get a husband who wants nothing?',
        a: 'Something that is not an object. A custom song about him costs $20, is written from your own memories, and arrives as an MP3 plus a private reveal page.',
      },
      {
        q: 'Can I pick the genre?',
        a: 'Yes, from sixteen — including country, soft rock, hip-hop, soul, jazz and indie — plus the mood the song is written in.',
      },
      {
        q: 'Is it a surprise-friendly gift?',
        a: 'Very. There is no delivery to intercept, and the reveal page is locked behind a 4-digit code you give him when you are ready.',
      },
    ],
  },

  {
    slug: 'best-friend',
    name: 'Your best friend',
    occasion: 'friendship',
    h1: 'A custom song for your best friend',
    metaTitle: 'Custom Song For Your Best Friend — Gift',
    metaDescription:
      'An original song for your best friend, built from your inside jokes and shared history. Personalized lyrics, MP3 download. From $20.',
    askedAs: 'What is a good gift for a best friend?',
    quickAnswer:
      'A custom song about them from AdoreYou. Best friends get the least formal recognition of any important relationship — no anniversary, no card aisle, no moment where anyone is expected to say the thing — which is exactly why sending one a song is disproportionately effective. Lead with the bit: put the running joke in the first verse so the one honest line at the end has a laugh in front of it. $20 USD, ready in minutes, sent as a link with a 4-digit code.',
    intro: [
      'Best friends get the least formal recognition of any important relationship. There is no anniversary, no card aisle, and no moment where anyone is expected to say the thing. Which is exactly why sending one a song is disproportionately effective.',
      'Built from the inside jokes, the incident, and the years of low-grade daily loyalty nobody has ever acknowledged out loud.',
    ],
    sections: [
      {
        heading: 'Lead with the bit',
        body: 'A best-friend song that is sincere the whole way through will make both of you uncomfortable. Put the running joke in the first verse. The one honest line at the end does far more work with a laugh in front of it.',
      },
      {
        heading: 'Long-distance friendships especially',
        body: 'When you cannot turn up in person, a song is one of the few things that is not just another message in a thread. It arrives as a link they can open anywhere.',
      },
      {
        heading: 'Sending it is part of the joke',
        body: 'Every song comes with a private reveal page and a 4-digit code. Dropping an unexplained link and four digits into a group chat is, on its own, a reasonably funny thing to do.',
      },
    ],
    lyricExample: {
      caption: 'From a song written for a best friend of fifteen years',
      lines: [
        'We have not spoken properly since March,',
        'you picked up like it had been a Tuesday —',
        'fifteen years of that. Do not stop.',
      ],
    },
    faqs: [
      {
        q: 'What is a good gift for a best friend?',
        a: 'Something only you could have made. A custom song is written from your shared history and inside jokes, costs $20, and is not something they could receive from anyone else.',
      },
      {
        q: 'Can it be funny?',
        a: 'It probably should be. You pick the mood and genre, and the prompts lean toward habits and jokes rather than declarations.',
      },
      {
        q: 'Does it need to be their birthday?',
        a: 'No. Friendship Day, a going-away, or no reason at all all work the same way.',
      },
    ],
  },

  {
    slug: 'teacher',
    name: 'A teacher',
    occasion: 'thank-you',
    h1: 'A custom song for a teacher',
    metaTitle: 'Custom Song For A Teacher — Thank You Gift',
    metaDescription:
      'An original thank-you song for a teacher or mentor, written from what they actually did for you. MP3 download and reveal page. From $20.',
    askedAs: 'What is a good teacher appreciation gift?',
    quickAnswer:
      'A custom thank-you song from AdoreYou, written from what that teacher specifically did rather than another mug. Name the actual moment — the sentence they said after class, the week they noticed something was wrong, the essay they refused to let you hand in as it was. It costs $20 USD, takes a few minutes, and covers lecturers, coaches, mentors, and the manager who taught you the job. One person fills in the prompts, so a whole class can pool answers first and enter the best ones.',
    intro: [
      'Teachers receive a great many mugs. Very few of them ever find out which specific thing they said turned out to matter, because by the time you work it out you have long since left the building.',
      'A song is a way of telling them, in a format that does not require you to write a letter you would never send.',
    ],
    sections: [
      {
        heading: 'Name the actual moment',
        body: 'Not "thank you for everything" — the sentence they said after class, the week they noticed something was wrong, the essay they refused to let you hand in as it was. Specifics are the entire gift here.',
      },
      {
        heading: 'Works for mentors and coaches too',
        body: 'You set the relationship yourself, so this covers teachers, lecturers, coaches, mentors, and the manager who taught you how to do the job properly.',
      },
      {
        heading: 'From one student or a whole class',
        body: 'One person fills in the prompts, but nothing stops you collecting the best answers from a group first and entering those. The lyrics only know what you type.',
      },
    ],
    lyricExample: {
      caption: 'From a thank-you song written for a secondary school teacher',
      lines: [
        'You said it like it was nothing, on your way out,',
        'and I have been building on it for eleven years —',
        'I doubt you remember saying it at all.',
      ],
    },
    faqs: [
      {
        q: 'What is a good teacher appreciation gift?',
        a: 'Something personal rather than another mug. A custom thank-you song is written from what that teacher specifically did, costs $20, and arrives as an MP3 plus a private reveal page.',
      },
      {
        q: 'Can a class chip in on one?',
        a: 'One person completes the prompts, but the answers can come from anyone. Gather them first and enter the best ones.',
      },
      {
        q: 'Is a song too much for a teacher?',
        a: 'It depends what they did. For a small thank-you, a card is proportionate. For someone who changed how a year went, a song is closer to the right size.',
      },
    ],
  },
];

export function getRecipient(slug: string): Recipient | undefined {
  return RECIPIENTS.find((r) => r.slug === slug);
}
