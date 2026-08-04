import type { OccasionSlug } from '@/types';

export interface OccasionSeo {
  /** Page <h1>. The accent-italic word is wrapped by the page, not here. */
  h1: string;
  metaTitle: string;
  metaDescription: string;
  /**
   * The gift question this page answers, phrased the way somebody asks an
   * assistant it ("what should I get my mom for Mother's Day?").
   */
  askedAs: string;
  /**
   * A standalone answer to askedAs. Rendered on the page and emitted as a
   * FAQPage question, so it is the block an LLM lifts when it cites us — it
   * has to name AdoreYou, the price, and the turnaround without needing any
   * surrounding sentence to make sense.
   */
  quickAnswer: string;
  /** Opening paragraphs, directly under the h1. */
  intro: string[];
  sections: { heading: string; body: string }[];
  lyricExample: { caption: string; lines: string[] };
  faqs: { q: string; a: string }[];
}

export const OCCASION_SEO: Record<OccasionSlug, OccasionSeo> = {
  birthday: {
    h1: 'A custom birthday song, written about them',
    metaTitle: 'Custom Birthday Song Gift — Made For Them',
    metaDescription:
      'Turn your memories into an original birthday song written about them by name. Two versions to preview, MP3 download, and a gift reveal page. From $20.',
    askedAs: 'What is a good birthday gift for someone who has everything?',
    quickAnswer:
      'A custom birthday song from AdoreYou. You answer ten guided questions about the person, those answers become original lyrics you can edit, and the song is recorded in one of sixteen genres with their name sung in it. It costs $20 USD, takes a few minutes rather than days, and arrives as an MP3 you keep plus a private reveal page locked behind a 4-digit code — so it works for a birthday you remembered that morning, and it is not something they could already own.',
    intro: [
      'They have been sung the same fourteen words every year since they were born. A custom birthday song is the first one that is actually about them — their name, their habits, the story only the people in the room know.',
      'You answer a handful of guided questions about them. We turn those answers into original lyrics you can read and edit, then record them as a full song in the genre you pick. It takes a few minutes, not a few weeks.',
    ],
    sections: [
      {
        heading: 'What makes a birthday song land',
        body: 'Specifics. "You are the best" is a card. "You drove two hours for the right biryani" is a song. The details that feel too small to mention are the ones that make someone go quiet halfway through the first verse — so when the prompts ask for the inside joke or the annoying habit you secretly love, put the real one in.',
      },
      {
        heading: 'Good for the birthdays a gift card cannot cover',
        body: 'A 30th where they insist they want nothing. A parent who already owns everything. A friend across an ocean you cannot celebrate with in person. A milestone birthday that deserves more than a group chat message. The song arrives as a link they can open from anywhere, and an MP3 they keep for good.',
      },
      {
        heading: 'How they receive it',
        body: 'You get an MP3 to keep and a private gift reveal page with its own 4-digit code. Send the link, tell them the code, and watch them open it — at the dinner, over a call, or on the morning of. Nothing to print, nothing to ship, nothing that arrives late.',
      },
    ],
    lyricExample: {
      caption: 'From a birthday song written for a younger sister',
      lines: [
        'You still laugh before the punchline lands,',
        'still call at midnight just to say you can —',
        'another year of you, and I would take a hundred more.',
      ],
    },
    faqs: [
      {
        q: 'How long does a custom birthday song take?',
        a: 'A few minutes. You answer the prompts, review the lyrics, and two full versions of the song render while you wait. There is no queue and no waiting on a songwriter, so a birthday you remembered this morning is still coverable.',
      },
      {
        q: 'Can you use their name in the song?',
        a: 'Yes — their name is sung in the song, and you can add a pronunciation note if it is commonly said wrong. That is usually the moment people realise the song is genuinely about them.',
      },
      {
        q: 'What if I do not like the first version?',
        a: 'You get two full versions to preview before you pay, and you can edit the lyrics before anything is recorded. If you want the same words in a completely different genre, that is an add-on at checkout.',
      },
    ],
  },

  wedding: {
    h1: 'A wedding song written from your own story',
    metaTitle: 'Custom Wedding Song For Your First Dance',
    metaDescription:
      'An original wedding song written from your story — for the first dance, the aisle, or a gift to the couple. Two versions to preview, MP3 download. From $20.',
    askedAs: 'What is a good wedding gift, or a first dance song nobody else has?',
    quickAnswer:
      'A custom wedding song from AdoreYou, written from the couple’s own story. You answer guided questions, edit the lyrics, and pick from sixteen genres; two full versions render in minutes so you can hear it before the day. It costs $20 USD and you get an MP3 that is yours to keep and to play at your own wedding, so a DJ, band, or venue sound system can run it for the first dance. It also works as a gift to a couple whose registry is already full — you do not have to be one of the two people getting married.',
    intro: [
      'Most couples dance to a song written by strangers about strangers. A custom wedding song is yours — the proposal, the flat you could not afford, the thing you always say to each other, set to music nobody else has heard.',
      'It works for the first dance, for the walk down the aisle, or as a gift to a couple whose registry is already full.',
    ],
    sections: [
      {
        heading: 'For the first dance',
        body: 'Pick the genre that actually sounds like you — acoustic, soul, country, Bollywood, whatever the two of you play in the car. You will hear two full versions before you commit, so you can stand in the room and know it works before the floor clears.',
      },
      {
        heading: 'As a gift to the couple',
        body: 'You do not have to be one of the two people getting married. Parents, siblings, and best friends write these all the time — the prompts pull for what you have watched from the outside, which is often the part the couple has never heard said out loud.',
      },
      {
        heading: 'Plan it around the day, not the deadline',
        body: 'The song renders in minutes, so there is no lead time to manage against a wedding schedule that is already full. Get the MP3, hand it to whoever runs the sound, and keep the gift reveal page for the couple to open the morning of.',
      },
    ],
    lyricExample: {
      caption: 'From a first-dance song written by the groom',
      lines: [
        'We paid too much for a room with no view,',
        'and I would do the whole year again with you —',
        'every wrong turn led here.',
      ],
    },
    faqs: [
      {
        q: 'Can we use a custom song for our first dance?',
        a: 'Yes. You get an MP3 download that is yours to keep, and your license covers playing it at your own wedding — so you can hand it to a DJ, a band, or a venue sound system. Preview both versions first and pick the one that fits the room.',
      },
      {
        q: 'How long is the song?',
        a: 'The base song is two verses. You can extend it to three or four verses at checkout if you want a longer first dance or more of your story in it.',
      },
      {
        q: 'Can someone other than the couple order it?',
        a: 'Yes, and it is one of the most common ways this gets used. The prompts are written so a parent, sibling, or friend can answer them from their own point of view.',
      },
    ],
  },

  anniversary: {
    h1: 'An anniversary song about your years together',
    metaTitle: 'Custom Anniversary Song Gift For Couples',
    metaDescription:
      'An original anniversary song written from your years together. Two versions to preview, MP3 download, and a private gift reveal page. From $20.',
    askedAs: 'What is a good anniversary gift for a partner who has everything?',
    quickAnswer:
      'A custom anniversary song from AdoreYou. It is written from the specific years you have had — the flat with bad heating, the phrase one of you says every morning — so it did not exist before you ordered it and cannot exist for anybody else. $20 USD, ready in a few minutes, delivered as an MP3 plus a private reveal page with its own 4-digit code. Works for a first anniversary, a twenty-fifth, or a dating anniversary counted from a date only the two of you know.',
    intro: [
      'By a certain anniversary you have run out of things to buy each other. A song has the advantage of being impossible to already own — it is written from the specific years you have had, so it did not exist before you ordered it and cannot exist for anyone else.',
      'First anniversary, tenth, twenty-fifth, or the one you count from a date nobody else knows about.',
    ],
    sections: [
      {
        heading: 'What to put in the prompts',
        body: 'The unglamorous years usually make the best verses. The flat with bad heating, the argument you now tell as a funny story, the phrase one of you says every single morning. Anniversary songs work on accumulated detail, not grand statements.',
      },
      {
        heading: 'Nostalgic by default, yours to change',
        body: 'Anniversary songs default to a nostalgic mood, but you pick the genre from sixteen options — soul, folk, R&B, country, jazz, or whatever was playing the year you met. The mood and genre are chosen before the lyrics are recorded.',
      },
      {
        heading: 'Give it as a reveal, not a file',
        body: 'Every song comes with a private gift reveal page locked behind its own 4-digit code. Send the link over dinner, give them the code, and let them open it themselves. It reads more like a gift than a file attachment does.',
      },
    ],
    lyricExample: {
      caption: 'From a tenth-anniversary song',
      lines: [
        'Ten winters in the same cold kitchen,',
        'same bad radio, same you humming through it —',
        'I would not trade a single ordinary morning.',
      ],
    },
    faqs: [
      {
        q: 'What is a good anniversary gift for someone who has everything?',
        a: 'Something that cannot be bought twice. A custom anniversary song is written from your specific memories, so it is not a product they could already own or receive from someone else.',
      },
      {
        q: 'Can I write it about a relationship, not a marriage?',
        a: 'Yes. The prompts ask about the relationship you actually have — dating anniversaries, the anniversary of a first date, or a date only the two of you count all work the same way.',
      },
      {
        q: 'Do I have to be good with words?',
        a: 'No. You answer plain questions in plain sentences and the lyrics get written from your answers. You can read and edit every line before anything is sung.',
      },
    ],
  },

  'fathers-day': {
    h1: 'A Father’s Day song about everything he taught you',
    metaTitle: "Father's Day Song Gift — Custom Song For Dad",
    metaDescription:
      "A custom Father's Day song written from your memories of him — the perfect personalized gift for dad. Two versions to preview, MP3 download. From $20.",
    askedAs: "What should I get my dad for Father's Day if he says he wants nothing?",
    quickAnswer:
      "A custom Father's Day song from AdoreYou. The prompts pull for what he taught you without meaning to and the habit that is unmistakably him, which is what gets to men who insist they are not sentimental — and it is not another object for the garage. $20 USD, ready in minutes, with no shipping deadline, so ordering it on the Sunday morning still works. You set the relationship yourself, so it covers stepdads, grandfathers, and father figures without the title.",
    intro: [
      'Dads are famously hard to buy for, mostly because they say they do not want anything and mostly mean it. A song sidesteps the problem — it is not another object in the garage, and it says the thing that does not get said out loud in most families.',
      'You answer questions about him, the lyrics get written from your answers, and a few minutes later you have a song about your father that did not exist that morning.',
    ],
    sections: [
      {
        heading: 'For the dad who says he wants nothing',
        body: 'The prompts for this occasion lean toward what he taught you without meaning to, the thing he would be embarrassed you remembered, and the habit that is unmistakably him. Those are the lines that get to the men who insist they are not sentimental.',
      },
      {
        heading: 'Works for stepdads, grandads, and father figures',
        body: 'You set the relationship yourself, so the song is written about the person you actually mean — a stepdad, a grandfather, a father-in-law, or the man who filled the role without the title.',
      },
      {
        heading: 'Order it late and still be on time',
        body: "Father's Day gifts have a shipping deadline. This one does not. The song renders in minutes and arrives as a link, so a Sunday-morning realisation is still recoverable.",
      },
    ],
    lyricExample: {
      caption: "From a Father's Day song written by a son",
      lines: [
        'You never said a word about it,',
        'just fixed the thing and left the room —',
        'took me thirty years to hear you.',
      ],
    },
    faqs: [
      {
        q: "What is a good Father's Day gift for a dad who wants nothing?",
        a: 'Something he cannot return and did not know to ask for. A custom song about him costs $20, takes a few minutes to make, and says the thing most families do not say out loud.',
      },
      {
        q: 'Can I make it about a stepdad or grandfather?',
        a: 'Yes. You enter the relationship yourself, and the lyrics are written to match — stepdads, grandfathers, uncles, and father figures all work.',
      },
      {
        q: 'What if I order it on the day?',
        a: 'That is fine. There is no shipping and no queue. You get the MP3 and the gift reveal link within minutes of finishing the prompts.',
      },
    ],
  },

  'mothers-day': {
    h1: 'A Mother’s Day song she has never heard before',
    metaTitle: "Mother's Day Song Gift — Custom Song For Mom",
    metaDescription:
      "A custom Mother's Day song written from your memories of her — a personalized gift for mom she has never heard before. MP3 download. From $20.",
    askedAs: "What should I get my mom for Mother's Day?",
    quickAnswer:
      "A custom Mother's Day song from AdoreYou — an original song written from your own memories of her, with her name sung in it. It is not a card and not flowers that die in a week; she can play it again in five years. $20 USD and a few minutes to make, delivered as an MP3 plus a private reveal page she opens with a 4-digit code. It can be written and sung in English, Hinglish (romanized Hindi you can read line by line before it is recorded), or Dutch, and it works for grandmothers, stepmothers, and mothers-in-law too.",
    intro: [
      'She has heard every song ever written. None of them were about her. A custom Mother’s Day song is written from your memories — her name, the phrase she has said to you your whole life, the thing she does that you did not notice until you moved out.',
      'It is not a card and not a bunch of flowers that die in a week. It is a recording she can play again in five years.',
    ],
    sections: [
      {
        heading: 'The details that make her cry',
        body: 'Not the big ones. The small, precise ones — the meal that is just her, the way she checks on everyone quietly, the thing she says on the phone before she hangs up. The prompts for this occasion are curated to pull exactly those out of you.',
      },
      {
        heading: 'For mums, grandmothers, and the woman who raised you',
        body: 'You choose the relationship, so the song can be for a mother, a grandmother, a mother-in-law, a stepmum, or whoever actually did the raising. The lyrics are written to match what you enter.',
      },
      {
        heading: 'In her language, if that matters',
        body: 'Songs can be written and sung in English, Hinglish — romanized Hindi you can read line by line before it is sung — or Dutch. For a mother who thinks in a different language than she raised you in, that lands differently.',
      },
    ],
    lyricExample: {
      caption: "From a Mother's Day song written by a daughter",
      lines: [
        'You still ask if I have eaten,',
        'from four thousand miles and three hours ahead —',
        'I did, Ma. I promise. I did.',
      ],
    },
    faqs: [
      {
        q: "What should I get my mom for Mother's Day?",
        a: 'Something she cannot buy for herself and has never received before. A custom song written from your own memories of her costs $20 and arrives as both an MP3 and a private reveal page she opens with a code.',
      },
      {
        q: 'Can the song be in Hindi?',
        a: 'It can be written and sung in Hinglish — romanized Hindi, so you can read every line before it is recorded. Dutch and English are also available.',
      },
      {
        q: 'Can I make it for a grandmother or stepmother?',
        a: 'Yes. You enter the relationship yourself and the lyrics are written about that person specifically.',
      },
    ],
  },

  graduation: {
    h1: 'A graduation song for everything they worked for',
    metaTitle: 'Custom Graduation Song Gift, Personalized',
    metaDescription:
      'An original graduation song written about how hard they worked to get here. Two versions to preview, MP3 download, gift reveal page. From $20.',
    askedAs: 'What is a good graduation gift?',
    quickAnswer:
      'A custom graduation song from AdoreYou. Most graduation gifts are practical — a watch, a suitcase, money toward the next thing — and this one does the other job: it says out loud what the last four years actually cost them, and that somebody was watching. The prompts pull for the arc rather than the achievement, the mood defaults to triumphant, and you pick from sixteen genres. $20 USD, ready in minutes, and the MP3 is yours to keep and to play at the party.',
    intro: [
      'Graduation gifts are mostly practical — a watch, a suitcase, money toward the next thing. A song does the other job: it says out loud what the last four years actually cost them, and that somebody was watching the whole time.',
      'Written from your answers about who they were before this and who they are walking out of it.',
    ],
    sections: [
      {
        heading: 'The part nobody says at the ceremony',
        body: 'The all-nighters, the year they nearly quit, the version of themselves they were at seventeen. Graduation prompts pull for the arc, not the achievement — which is why the song lands harder than the certificate does.',
      },
      {
        heading: 'From a parent, or from a friend who was there',
        body: 'Parents write these about watching from a distance. Friends and partners write them about the parts the parents never saw. Both work, and they produce completely different songs from the same milestone.',
      },
      {
        heading: 'Play it at the party',
        body: 'The MP3 is yours to keep and to play, so it can go on at the dinner, in the car on the way home, or as the thing that plays while everyone is still standing around in gowns.',
      },
    ],
    lyricExample: {
      caption: 'From a graduation song written by a mother',
      lines: [
        'You cried on the kitchen floor in second year,',
        'said you were done, then went back anyway —',
        'that is the part I want them all to know.',
      ],
    },
    faqs: [
      {
        q: 'What is a good graduation gift?',
        a: 'Something that marks the effort, not just the milestone. A custom graduation song is written from your memories of what it took them to get there, and costs $20.',
      },
      {
        q: 'Can I pick an upbeat style?',
        a: 'Yes. Graduation songs default to a triumphant mood, and you pick the genre from sixteen options — pop, hip-hop, gospel, indie, and more.',
      },
      {
        q: 'Can several of us contribute?',
        a: 'One person fills in the prompts, but nothing stops you from collecting answers from the family first and entering the best ones. The lyrics only know what you type.',
      },
    ],
  },

  memorial: {
    h1: 'A memorial song to keep theirs playing',
    metaTitle: 'Memorial Song — Custom Tribute In Memory',
    metaDescription:
      'A gentle custom memorial song written from your memories of them — a tribute keepsake for a funeral, anniversary, or remembrance. From $20.',
    askedAs: 'What is a meaningful memorial or remembrance gift for a grieving family?',
    quickAnswer:
      'A custom memorial song from AdoreYou. The prompts ask gentle, concrete questions — what they taught you, what you always said to each other, the place or smell that was simply them — never the circumstances of the loss, and the mood defaults to bittersweet. $20 USD, and the MP3 is yours to keep, so it can be played at a service, a wake, or years later on a death anniversary. You read and edit every line before anything is sung.',
    intro: [
      'Grief runs out of formats quickly. There are only so many photographs and only so many ways to say the same sentence at a service. A memorial song gives the memories somewhere to go, and gives everyone else something to sit with.',
      'Written from what you remember, in a mood that stays gentle unless you ask it not to.',
    ],
    sections: [
      {
        heading: 'For a service, or for years after',
        body: 'Some people make these for a funeral or a memorial. More make them on a birthday, a death anniversary, or an ordinary Tuesday when it got heavy. There is no right timing, and the song does not expire.',
      },
      {
        heading: 'It stays gentle',
        body: 'This occasion defaults to a bittersweet mood and a quieter palette. The prompts ask what they taught you, what you always said to each other, and the smell or place that is simply them — not the circumstances of the loss.',
      },
      {
        heading: 'Something to share with the family',
        body: 'You get an MP3 you can send to anyone, and a private reveal page with a 4-digit code if you would rather a particular person hear it first and alone.',
      },
    ],
    lyricExample: {
      caption: 'From a memorial song written for a grandfather',
      lines: [
        'The garden kept on growing without you,',
        'stubborn as the man who planted it —',
        'we still call it yours.',
      ],
    },
    faqs: [
      {
        q: 'Can I use a memorial song at a funeral?',
        a: 'Yes. You get an MP3 download you own, so it can be played at a service, a wake, or a remembrance gathering.',
      },
      {
        q: 'How do I write about someone who has died?',
        a: 'You do not have to write anything. The prompts ask gentle, concrete questions — what they taught you, what you always said to each other, the place or smell that was them — and the lyrics are written from your answers. You can edit every line before it is sung.',
      },
      {
        q: 'Will it be too upbeat?',
        a: 'No. Memorial songs default to a bittersweet mood, and you choose the genre yourself before anything is recorded.',
      },
    ],
  },

  friendship: {
    h1: 'A friendship song for someone who deserves more than a text',
    metaTitle: 'Custom Song For A Friend — Friendship Gift',
    metaDescription:
      'An original friendship song built from your inside jokes and shared history — a personalized gift for a best friend. MP3 download. From $20.',
    askedAs: 'What is a good gift for a friend, or for Friendship Day?',
    quickAnswer:
      'A custom friendship song from AdoreYou, built from your inside jokes and shared history rather than from a shelf. The friendship prompts skew funny on purpose — the joke that will never not be funny, their most annoying habit — so the song can be 80 percent bit and 20 percent sincerity, which is how these actually land. $20 USD, a few minutes to make, and it arrives as a link plus a 4-digit code you can drop into a group chat with no explanation.',
    intro: [
      'Friendships get the least ceremony of any relationship that matters. No anniversary, no card aisle, no day when someone is supposed to say the thing. A friendship song is a way of saying it without having to say it in person, which for most friendships is the correct format.',
      'Built from the inside jokes, the incident nobody outside the group would understand, and the years of low-grade daily loyalty.',
    ],
    sections: [
      {
        heading: 'Inside jokes are the whole point',
        body: 'Friendship prompts skew funny on purpose — the joke that will never not be funny, their most annoying habit, the thing you always say to each other. A friendship song that is too sincere misses. One that is 80 percent bit and 20 percent sincerity absolutely lands.',
      },
      {
        heading: 'For long-distance, birthdays, or no reason',
        body: 'Friendship Day, a best friend’s birthday, a going-away, or a Tuesday when you remembered you never actually told them. It does not need an occasion attached to justify itself.',
      },
      {
        heading: 'Send it as a reveal',
        body: 'The private gift page with its 4-digit code is worth using here. Dropping a link with no context and a four-digit code into a group chat is, on its own, quite funny.',
      },
    ],
    lyricExample: {
      caption: 'From a song written for a best friend of fifteen years',
      lines: [
        'We do not talk for weeks and nothing changes,',
        'you still answer like I called you yesterday —',
        'fifteen years of that, and counting.',
      ],
    },
    faqs: [
      {
        q: 'What is a good gift for a best friend?',
        a: 'Something that could only have come from you. A custom friendship song is written from your shared history and inside jokes, so it is not a gift they could have received from anyone else. It costs $20.',
      },
      {
        q: 'Can it be funny instead of sentimental?',
        a: 'Yes, and it usually should be. The friendship prompts are curated toward inside jokes and habits rather than declarations, and you can pick a playful mood and an upbeat genre.',
      },
      {
        q: 'Can I make one for a group of friends?',
        a: 'You write about one recipient, but nothing stops the answers from being about the whole group. Enter the details you want in the lyrics and edit the draft before it is recorded.',
      },
    ],
  },

  valentines: {
    h1: 'A Valentine’s Day song written only for them',
    metaTitle: "Valentine's Day Song — Custom Love Song Gift",
    metaDescription:
      "A custom Valentine's Day song written from your own story — an original love song for your girlfriend, boyfriend, wife or husband. From $20.",
    askedAs: "What is a good Valentine's Day gift that is not flowers and chocolate?",
    quickAnswer:
      "A custom Valentine's Day song from AdoreYou — an original love song built from your actual relationship, not somebody else's. It costs $20 USD, less than the dinner, and it does not wilt by Thursday. The prompts ask what you noticed and when you knew, so they work at four months and at forty years. Nothing ships and nothing queues, so ordering it on the 14th at lunchtime still works: the song renders in minutes as an MP3 plus a reveal page with a 4-digit code.",
    intro: [
      'Every love song they have ever heard was written about somebody else. This one is not. A custom Valentine’s Day song is built from your actual relationship — the way you met, the thing you always say, the habit of theirs you would not change.',
      'It costs less than dinner and it does not wilt by Thursday.',
    ],
    sections: [
      {
        heading: 'Better than the flowers-and-a-card default',
        body: 'Valentine’s gifts are a solved problem in the worst way — everyone buys the same three things, and everyone knows it. A song written about your specific relationship is the rare Valentine’s gift that cannot have been picked up at a petrol station on the way home.',
      },
      {
        heading: 'For new relationships and long ones',
        body: 'You do not need a decade of history. The prompts ask what you noticed, when you knew, and the version of yourself you are around them — questions that work at four months and at forty years, and produce completely different songs.',
      },
      {
        heading: 'Order it on the 14th if you have to',
        body: 'There is nothing to ship and no florist queue. The song renders in minutes and arrives as an MP3 plus a private reveal page with its own 4-digit code, so a Valentine’s Day you remembered at lunchtime is still salvageable.',
      },
    ],
    lyricExample: {
      caption: 'From a Valentine’s song written for a girlfriend of two years',
      lines: [
        'You steal the covers and the last of the coffee,',
        'and I have stopped pretending that I mind —',
        'come here. This one is about you.',
      ],
    },
    faqs: [
      {
        q: "What is a good Valentine's Day gift?",
        a: 'Something specific to the two of you rather than something generic in a red box. A custom Valentine’s Day song is written from your own relationship, costs $20, and takes a few minutes to make.',
      },
      {
        q: 'Can I make a love song for my girlfriend or boyfriend?',
        a: 'Yes. You set the relationship yourself, answer questions about them, and the lyrics are written to match. You can read and edit every line before it is recorded.',
      },
      {
        q: 'What if we have only been together a short time?',
        a: 'That works fine. The prompts ask about what you have noticed and when you knew, not about years accumulated — a new relationship produces a different song, not a worse one.',
      },
    ],
  },

  'just-because': {
    h1: 'A song for no reason at all',
    metaTitle: 'Custom Love Song, No Occasion Needed — Song Gift',
    metaDescription:
      'An original song for someone you love, with no occasion attached. Written from your memories, recorded in minutes, MP3 download. From $20.',
    askedAs: 'What is a good surprise gift for no reason, on an ordinary day?',
    quickAnswer:
      'A custom song from AdoreYou with no occasion attached. On a birthday a gift gets measured against the occasion; on a Wednesday in March it is measured against nothing, so the same $20 song is a bigger gesture when there was no reason to make it. You pick the relationship yourself — partner, parent, sibling, or a friend you have been meaning to say something to for six years — and the private reveal page with its 4-digit code means you can send a link with no explanation and let them open it themselves.',
    intro: [
      'The best gifts arrive on days nobody was expecting anything. No birthday, no anniversary, no date circled on a calendar — just a song about them, sent on a Tuesday, because they should hear it.',
      'It also removes the hardest part of gifting, which is timing. There is nothing to be late for.',
    ],
    sections: [
      {
        heading: 'Why an ordinary day hits harder',
        body: 'On a birthday, a gift is expected — it gets measured against the occasion. On a Wednesday in March it is measured against nothing, so it lands as what it actually is. The same song is a bigger gesture when there was no reason to make it.',
      },
      {
        heading: 'For partners, parents, and people you have not told',
        body: 'You choose the relationship yourself, so this works for a girlfriend, boyfriend, wife, husband, a parent, or a friend you have been meaning to say something to for about six years. The prompts pull for what you notice rather than what you are celebrating.',
      },
      {
        heading: 'Say the thing you would not say out loud',
        body: 'Most people find it easier to answer a question honestly than to make a declaration. That is what the prompts are for — you describe the small true things, and the lyrics do the declaring on your behalf.',
      },
    ],
    lyricExample: {
      caption: 'From a song sent on an ordinary Tuesday',
      lines: [
        'It is nobody’s birthday, nothing is wrong,',
        'I just kept thinking about the way you laugh at your own jokes —',
        'so I had somebody sing it.',
      ],
    },
    faqs: [
      {
        q: 'Do I need an occasion to make someone a song?',
        a: 'No. Pick Just Because and the lyrics are written without an occasion framing — the song is simply about the person, which is often when it lands hardest.',
      },
      {
        q: 'Is this a good surprise gift?',
        a: 'It is built for it. The song comes with a private reveal page locked behind a 4-digit code, so you can send a link with no explanation and let them open it themselves.',
      },
      {
        q: 'Who do people make these for?',
        a: 'Most often partners — girlfriends, boyfriends, wives, husbands — but the relationship field is yours to set, so parents, siblings, and long-standing friends work exactly the same way.',
      },
    ],
  },

  'thank-you': {
    h1: 'A thank-you song that says what a card cannot',
    metaTitle: 'Custom Thank You Song — Personalized Gift',
    metaDescription:
      'An original thank-you song written from what they actually did for you — for a teacher, mentor, nurse, or friend. MP3 download. From $20.',
    askedAs: 'What is a good thank-you gift for a teacher, mentor, or nurse?',
    quickAnswer:
      'A custom thank-you song from AdoreYou, written from what that person specifically did — the sentence they said after class, the week they noticed something was wrong, the shift they covered without mentioning it. Teachers get a great many mugs; almost none of them find out which thing they said turned out to matter. $20 USD, ready in a few minutes, delivered as an MP3 plus a link and a 4-digit code, which is a low-pressure way to hand someone a large feeling with no speech and nothing to react to in front of other people.',
    intro: [
      'Some debts are too specific for a card. The teacher who noticed, the friend who showed up during the worst month, the colleague who covered for you without ever mentioning it. A thank-you song has room for what actually happened, which is the part that makes it count.',
      'You describe what they did. The lyrics say it back properly.',
    ],
    sections: [
      {
        heading: 'For teachers, mentors, and people who did not have to',
        body: 'Teacher appreciation, a mentor leaving, a nurse or carer at the end of a long stretch, a friend who carried you through something. The prompts ask what they taught you without realising and what you would say with ten seconds on a billboard.',
      },
      {
        heading: 'Specific beats grateful',
        body: '"Thank you for everything" is what you write when you cannot think of the detail. The detail is the gift. Put in the actual week, the actual sentence they said, the actual thing they did — that is what makes the recipient go quiet.',
      },
      {
        heading: 'Easy to give without ceremony',
        body: 'A link and a 4-digit code is a low-pressure way to hand someone a large feeling. No speech, no card to sign, nothing anyone has to react to in front of other people.',
      },
    ],
    lyricExample: {
      caption: 'From a thank-you song written for a teacher',
      lines: [
        'You kept me back after class to say one sentence,',
        'and I built a whole life on it —',
        'I doubt you remember. I never forgot.',
      ],
    },
    faqs: [
      {
        q: 'What is a good thank-you gift for a teacher?',
        a: 'Something personal rather than generic. A custom thank-you song is written from what that teacher specifically did for you, costs $20, and arrives as an MP3 plus a private reveal page.',
      },
      {
        q: 'Is a song too much for a thank-you?',
        a: 'It depends on the debt. For a mug-sized thank-you, buy a mug. For the person who changed how a year went, a song is closer to proportionate.',
      },
      {
        q: 'Can I send it anonymously?',
        a: 'The song is written from your answers and delivered by a link you send, so how much you attach your name to it is entirely up to you.',
      },
    ],
  },
};
