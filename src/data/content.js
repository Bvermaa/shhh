export const OPENING_LETTER_RUNS = [
  { text: 'Dear Erika, ❤️', bold: true },
  {
    text: `

I don't really know how to begin this, but I just wanted to write something to you.

I tried calling you a few days ago, but your phone was switched off. I tried again the next day, but you didn't pick up. I've also sent you a few messages, but haven't heard back.

I don't know what's going on in your life right now. I don't know if you're busy, dealing with something, or simply need some time for yourself. And I don't want to assume anything.

I just hope everything is okay with you.

You know, sometimes I wonder if you're doing alright, if you're taking care of yourself, if you're getting enough rest, and if things are going the way you hoped they would.

I know you're someone who likes to handle things on your own. You probably don't share everything that's going on in your mind, and that's completely okay. You don't have to explain anything to me.

I just want to know that you're fine.

And whenever you feel comfortable, please call me back once. There's someone who genuinely waits to see your name appear on their phone screen, someone who would be really happy just to hear your voice and know that you're doing okay.

No explanations, no questions, no pressure. Just a little conversation, whenever you feel like it.

And before you leave this page, there's something else I want you to see.

I've taken some time to put this little website together, and it's entirely for you.

Every little section, every word, every flower and every tiny detail has been put together with one simple thought: to make you smile.

I know you love creating beautiful things, so I thought I'd create something beautiful for you for a change.

I hope you like it.

And more than anything, I hope you're happy, healthy, and doing well.

`,
    bold: false,
  },
  { text: 'Take care of yourself, Erika. Please.', bold: true },
  {
    text: `

With warmth,

`,
    bold: false,
  },
  { text: 'Someone who genuinely wishes you well. 🌷', bold: true },
];

export const SELF_CARE_CHECKLIST = [
  { id: 'water', label: 'Took a slow sip of water', color: '#E8BFC1' },
  { id: 'breath', label: 'Paused for one gentle deep breath', color: '#A8B5A0' },
  { id: 'shoulders', label: 'Unclenched my shoulders & jaw', color: '#D8CDE8' },
  { id: 'smile', label: 'Found one tiny thing that made me smile', color: '#F4D6C2' },
];

export const CREATIVITY_CARDS = [
  {
    id: 'gifting',
    tag: 'Handmade with heart',
    title: 'The Art of Gifting',
    emoji: '🎁',
    imageKey: 'giftHamper',
    alt: 'Handmade kraft gift hamper tied with dusty rose and sage linen ribbons, dried flowers, and a paper tag',
    accentColor: '#E8BFC1',
    tapeClass: 'washi-tape',
    rotation: '-1.5deg',
    paragraphs: [
      'You have this special way of turning simple things into thoughtful gifts that make people smile.',
    ],
    bonusNote: 'Every ribbon you tie feels like wrapping up a little piece of warmth.',
  },
  {
    id: 'crochet',
    tag: 'Loop by loop',
    title: 'A Little Yarn, A Lot of Love',
    emoji: '🧶',
    imageKey: 'crochetFlowers',
    alt: 'Handmade crochet tulips and daisies in pastel tones with soft yarn balls and a wooden crochet hook',
    accentColor: '#A8B5A0',
    tapeClass: 'washi-tape washi-tape-sage',
    rotation: '1.2deg',
    paragraphs: [
      'Loop by loop, you don\u2019t just make things \u2014 you weave warmth into them. Never stop crocheting.',
    ],
    bonusNote: 'Patience woven loop by loop — somehow it always turns into something lovely.',
  },
  {
    id: 'artist',
    tag: 'Imagination in bloom',
    title: 'The Artist Within',
    emoji: '🎨',
    imageKey: 'artistWorkspace',
    alt: 'Cozy watercolor studio workspace with an open floral sketchbook, paintbrushes, palette, and pressed flowers',
    accentColor: '#D8CDE8',
    tapeClass: 'washi-tape washi-tape-lavender',
    rotation: '-0.9deg',
    paragraphs: [
      'Keep exploring, experimenting, and making things that make your heart happy. Never lose that spark.',
    ],
    bonusNote: 'Never stop noticing colors, tiny details, and quiet beauty everywhere.',
  },
];

export const STICKY_NOTES = [
  {
    id: 'ambition',
    title: 'YOUR AMBITION',
    message:
      "Never make your dreams smaller for anyone. Keep chasing everything you've imagined for yourself.",
    bg: '#F8DFCC', // soft peach
    tape: 'rgba(168, 181, 160, 0.58)',
    rotation: -2.4,
    preview: 'Never make your dreams smaller…',
    accent: '#C98A63',
    doodle: 'sparkle',
  },
  {
    id: 'creativity',
    title: 'YOUR CREATIVITY',
    message:
      'The world needs more people who can turn simple things into beautiful creations.',
    bg: '#F2D6D8', // dusty rose tint
    tape: 'rgba(244, 214, 194, 0.72)',
    rotation: 2.1,
    preview: 'Turning simple things into beauty…',
    accent: '#BA7D82',
    doodle: 'flower',
  },
  {
    id: 'determination',
    title: 'YOUR DETERMINATION',
    message:
      'Even when progress feels slow, every little step matters.',
    bg: '#DFE6D9', // sage green tint
    tape: 'rgba(232, 191, 193, 0.64)',
    rotation: -1.4,
    preview: 'Every little step matters…',
    accent: '#718468',
    doodle: 'leaf',
  },
  {
    id: 'individuality',
    title: 'YOUR INDIVIDUALITY',
    message:
      "You don't have to become anyone else. Keep being your own kind of wonderful.",
    bg: '#E8E0F2', // muted lavender tint
    tape: 'rgba(168, 181, 160, 0.55)',
    rotation: 1.9,
    preview: 'Your own kind of wonderful…',
    accent: '#8D77AC',
    doodle: 'star',
  },
  {
    id: 'smile',
    title: 'YOUR SMILE',
    message:
      'I hope life gives you countless reasons to smile, even on ordinary days.',
    bg: '#FBF0D9', // warm buttercream ivory
    tape: 'rgba(216, 205, 232, 0.65)',
    rotation: -2.0,
    preview: 'Countless reasons to smile…',
    accent: '#B6945A',
    doodle: 'sun',
  },
  {
    id: 'yourself',
    title: 'YOURSELF',
    message:
      'Among all the things you take care of, never forget to take care of yourself.',
    bg: '#F3DFD6', // blush peach
    tape: 'rgba(232, 191, 193, 0.68)',
    rotation: 1.5,
    preview: 'Never forget to take care of you…',
    accent: '#B87E74',
    doodle: 'heart',
  },
];

export const LETTER_TEXT = `Dear Erika,

There's something I've wanted to say, not because there's a special occasion, but simply because sometimes certain people deserve to hear good things about themselves.

I don't know if you realise how inspiring you are.

I admire the way you chase your ambitions, the creativity you put into the things you make, and the way you keep going.

Maybe I don't always express it. Maybe I don't always find the right words. But that doesn't change the fact that I genuinely wish beautiful things for you.

I hope life takes you to all the places you've dreamed of going.

I hope your hard work turns into opportunities you never imagined.

I hope your little creative projects become something you're incredibly proud of.

And I hope that somewhere between your responsibilities, work, dreams, and everyday chaos, you never forget to take care of yourself.

You deserve happiness that doesn't have to be earned through hard work.

You deserve peaceful days, genuine smiles, good people, and countless reasons to feel proud of yourself.

And if there's one thing I want you to know, it's this:

Even on days when you don't feel like your best self, you're still someone worth celebrating.

Take care of yourself, Erika.

Always keep creating. Always keep dreaming.

And please, don't forget to smile.

With genuine warmth,

Someone who wishes you well. ❤️`;

export const HAPPINESS_MESSAGES = [
  'Somewhere, someone is probably smiling because of something you created.',
  "You're allowed to have an unproductive day. The world won't end.",
  "Your dreams are valid, even the ones you haven't told anyone about.",
  "Don't forget to drink some water, miss busy bee!",
  "You're doing better than you think.",
  'May something unexpectedly wonderful happen to you today.',
  "Here's your permission to take a break without feeling guilty.",
  'Keep making beautiful things.',
  "You're someone's favourite kind of inspiration.",
  'I hope today is kinder to you.',
  'Even flowers take their time to bloom.',
  'Your next chapter might be your favourite one.',
  'May your coffee be good and your worries be small.',
  "Don't forget to appreciate the person you are becoming.",
  'Sending a little sunshine your way.',
  'You deserve a peaceful mind and a happy heart.',
  'Keep believing in the little things you dream about.',
  "One bad day doesn't define your entire journey.",
  'I hope something makes you laugh unexpectedly today.',
  "A little reminder that you're doing just fine.",
];

export const GARDEN_WISHES = [
  {
    id: 'dreams',
    label: 'Dreams',
    wish: 'A flower for your dreams. May they grow bigger than your fears.',
    petalColor: '#F2B8B5',
    centerColor: '#F7D794',
    stemHeight: 74,
    x: '14%',
    y: '68%',
    flowerType: 'tulip',
  },
  {
    id: 'happiness',
    label: 'Happiness',
    wish: 'A flower for your happiness. May you find reasons to smile in the smallest things.',
    petalColor: '#FFF5E4',
    centerColor: '#EBB96B',
    stemHeight: 62,
    x: '32%',
    y: '54%',
    flowerType: 'daisy',
  },
  {
    id: 'creativity',
    label: 'Creativity',
    wish: 'A flower for your creativity. May you never run out of beautiful ideas.',
    petalColor: '#CBB8DF',
    centerColor: '#F5D599',
    stemHeight: 82,
    x: '51%',
    y: '64%',
    flowerType: 'blossom',
  },
  {
    id: 'peace',
    label: 'Peace',
    wish: 'A flower for your peaceful days. May life be gentle with you.',
    petalColor: '#F4CEB6',
    centerColor: '#DDA06B',
    stemHeight: 68,
    x: '70%',
    y: '53%',
    flowerType: 'cosmos',
  },
  {
    id: 'future',
    label: 'Future',
    wish: "A flower for your future. May it be everything you've been working towards and more.",
    petalColor: '#F6C86E',
    centerColor: '#8B6244',
    stemHeight: 88,
    x: '86%',
    y: '67%',
    flowerType: 'sunflower',
  },
];
