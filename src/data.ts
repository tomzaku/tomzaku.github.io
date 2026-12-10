export interface Feature {
  title: string
  body: string
  image: string
  tags?: string[]
  wide?: boolean
}

export interface AppInfo {
  id: string
  name: string
  /** shorter label for the mobile quick nav */
  short?: string
  domain: string
  href: string
  accent: string
  /** raw colour for three.js (hex) */
  hex: number
  tagline: string
  aiFeature: string
  cover: string
  highlights: string[]
  features: Feature[]
  gallery?: { title: string; body: string; items: { label: string; image: string }[] }
}

const f = (name: string) => `/features/${name}.webp`

export const APPS: AppInfo[] = [
  {
    id: 'voca',
    name: 'Voca',
    domain: 'v.trile.site',
    href: 'https://v.trile.site',
    accent: 'var(--coral)',
    hex: 0xff6b4a,
    tagline: 'A playful English studio: vocabulary games, speaking, listening, grammar and a whole pixel-art city to explore.',
    aiFeature: 'AI writes the clues, dialogues and stories, and doubles as a voice tutor for speaking practice.',
    cover: f('voca-flashcards'),
    highlights: ['Flashcards', 'Speak', 'Listen', 'Writing', 'Grammar', 'World'],
    features: [
      {
        title: 'Guess the word, your way',
        body: 'Each card gives a definition, examples, synonyms and antonyms. Answer by spelling it letter by letter, picking from choices, listening or saying it out loud, with a hint in your own language when you get stuck.',
        image: f('voca-letters'),
        tags: ['Smart mode', 'Letters', 'Choice', 'Listen', 'Speak'],
      },
      {
        title: 'Daily dialogues and AI role-play',
        body: 'Sixty real-life conversations, from ordering coffee to booking a taxi. Listen to the whole thing, then play the barista or the customer yourself, or role-play freely with AI.',
        image: f('voca-roleplay'),
        tags: ['60 dialogues', 'Be the barista', 'Role-play with AI'],
      },
      {
        title: 'IELTS Speaking, parts 1 to 3',
        body: 'Eighty-four exam topics with model answers you can listen to and take turns on. When you are ready, sit a full mock test with an AI examiner.',
        image: f('voca-ielts'),
        tags: ['84 topics', 'Mock test with AI'],
      },
      {
        title: 'Shadow any YouTube video',
        body: 'Paste a link to a song, film scene or talk. Each caption plays, the video pauses, and you say it back. Kids songs are ready to go.',
        image: f('voca-shadowing'),
        tags: ['YouTube', 'Shadowing', 'Pronunciation'],
      },
      {
        title: 'The IPA sound chart',
        body: 'All 44 sounds of British English. Hear each one, see how the mouth makes it, compare similar sounds and test your ear with a listening quiz.',
        image: f('voca-ipa'),
        tags: ['44 sounds', 'Compare', 'Listening quiz'],
      },
      {
        title: 'Podcasts with full scripts',
        body: 'Thirty-six episodes on psychology, science, business and more, with a read-along transcript and translation. The voice is a neural model that runs right in your browser.',
        image: f('voca-podcast'),
        tags: ['36 episodes', 'Dictation', 'On-device AI voice'],
      },
      {
        title: '77 grammar lessons, A1 to C2',
        body: 'Every lesson teaches the rule and the form with spoken examples, then moves on to practice questions and your result.',
        image: f('voca-grammar'),
        tags: ['CEFR levels', 'Learn, practise, result'],
      },
      {
        title: 'Walk around Huế and learn',
        body: 'A pixel-art version of Vietnam’s old imperial city. Dress up your buddy, walk the riverside, read the real history of each landmark and meet keepers who teach vocabulary, speaking and writing.',
        image: f('voca-world'),
        tags: ['Pixel-art world', 'Real landmarks', 'Lessons in the city'],
        wide: true,
      },
    ],
  },
  {
    id: 'dreamer',
    name: 'Dreamer',
    domain: 'd.trile.site',
    href: 'https://d.trile.site',
    accent: 'var(--mint)',
    hex: 0x5be3a8,
    tagline: 'Build habits and track your day, one checklist at a time.',
    aiFeature: 'Type what you want to build and AI turns it into a full checklist with fields, schedule and notes.',
    cover: f('dreamer-today'),
    highlights: ['Focus timer', 'Keyboard-first', 'Lunar dates', 'Works offline'],
    features: [
      {
        title: 'Every task, as deep as you need',
        body: 'Start with a title, then add a schedule, a duration target, tags, sub-tasks or your own steps and fields. Hit Focus to start a timer on it.',
        image: f('dreamer-task'),
        tags: ['Steps & fields', 'Sub-tasks', 'Focus'],
      },
      {
        title: 'Your week at a glance',
        body: 'Switch between day, week, month and year views. Tasks land on the calendar so you can see what is coming.',
        image: f('dreamer-week'),
        tags: ['Day', 'Week', 'Month', 'Year'],
      },
      {
        title: 'Discover challenges',
        body: 'Join checklists other people have built, from a LeetCode grind to the 1000 push-ups Saitama challenge, and see how many have joined.',
        image: f('dreamer-discover'),
        tags: ['Community', 'Templates'],
      },
      {
        title: 'Challenge a friend',
        body: 'Send someone a challenge link. They see the goals, the weekly rhythm and every step, then take it on with you and race to keep the streak alive.',
        image: f('dreamer-challenge'),
        tags: ['Share a link', 'Streaks', 'Goals'],
      },
    ],
  },
  {
    id: 'newtab',
    name: 'Dreamer New Tab',
    short: 'New Tab',
    domain: 'd.trile.site/new-tab',
    href: 'https://d.trile.site/new-tab',
    accent: 'var(--violet)',
    hex: 0xb18cff,
    tagline: 'A Chrome extension that turns every new tab into a calm dashboard: a big clock and focus timer, today’s tasks, your bookmarks, widgets and a new wallpaper each time.',
    aiFeature: 'Captures live captions from Google Meet or any tab and saves them as a note with an AI summary, and AI sorts your open tabs into smart groups.',
    cover: f('newtab-home'),
    highlights: ['Chrome extension', 'Focus timer', 'Bookmarks dock', 'Meeting captions', 'Saved tab sessions'],
    features: [
      {
        title: 'One search box for everything',
        body: 'Press Space anywhere. Search Google, your history and the tabs you already have open, add a task with +, or jot a line into your note with note:.',
        image: f('newtab-search'),
        tags: ['Space to search', '+ add a task', 'note:', 'Switch to open tabs'],
      },
      {
        title: 'Mini apps without leaving the tab',
        body: 'Type qr: for a QR code, = for a sum, json: to tidy JSON or col: for a colour. The answer shows up as you type, ready to copy.',
        image: f('newtab-qr'),
        tags: ['qr:', '=', 'json:', 'col:'],
      },
      {
        title: 'A dock of handy tools',
        body: 'A calculator, a JSON formatter, a colour picker that can pick from the screen and a QR maker sit in the dock, beside your bookmark folders. Pinned sites can even open as little windows.',
        image: f('newtab-color'),
        tags: ['Colour picker', 'Bookmark folders', 'Open as window'],
      },
      {
        title: 'Widgets for your whole day',
        body: 'Weather, air quality, today’s meetings, year progress, the LeetCode daily question, words from Voca, a writing coach, gold and exchange rates, Hacker News and xkcd. Start from a Daily, Developer, Markets or Learning layout and arrange the rest.',
        image: f('newtab-widgets'),
        tags: ['LeetCode', 'Voca', 'Meeting captions', 'Markets', 'Layouts'],
      },
    ],
    gallery: {
      title: 'A new wallpaper every tab',
      body: 'Forests, rivers, mountains at night and a lo-fi café, each with a short note to start your day.',
      items: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => ({ label: ['Painted forest', 'Rainforest desk', 'Violet woods', 'Lo-fi café', 'Golden stream', 'Open meadow', 'Night peaks', 'Misty pines'][n - 1], image: f(`wall-${n}`) })),
    },
  },
  {
    id: 'interview',
    name: 'Interview Prep',
    short: 'Interview',
    domain: 'i.trile.site',
    href: 'https://i.trile.site',
    accent: 'var(--cobalt)',
    hex: 0x4f7bff,
    tagline: '327 full-stack interview questions with a built-in code runner and study plan.',
    aiFeature: 'Practise with an AI interviewer that asks follow-ups, probes edge cases and gives real feedback.',
    cover: f('interview-question'),
    highlights: ['327 questions', '134 algorithms', 'Company tags', 'Progress tracking'],
    features: [
      {
        title: 'A week-by-week study plan',
        body: 'A structured roadmap that walks from arrays and hashing to system design, with every question checked off as you go.',
        image: f('interview-plan'),
        tags: ['Roadmap', 'Easy / Medium / Hard'],
      },
      {
        title: 'Run code in the browser',
        body: 'Write your solution in the playground, run it, then submit against ten tests. Reveal the brute-force and optimal solutions when you are done.',
        image: f('interview-playground'),
        tags: ['Run', 'Submit (10 tests)', 'Solutions'],
      },
      {
        title: 'AI mock interviews',
        body: 'Start a mock interview on any question. The AI interviewer asks follow-ups and probes edge cases, just like a real one. Bring your own Gemini key on the free tier.',
        image: f('interview-mock'),
        tags: ['Follow-ups', 'Feedback', 'Gemini'],
      },
      {
        title: 'Explain like I’m 5',
        body: 'Hard topics come with a plain-language analogy. A JWT is a nightclub stamp, a refresh token is the ticket stub in your wallet.',
        image: f('interview-eli5'),
        tags: ['Analogies', 'Key takeaways'],
      },
      {
        title: 'Much more than algorithms',
        body: 'JavaScript, Node.js, React, design systems, design patterns, system design, backend, AI and behavioural STAR stories, all tagged by the companies that ask them.',
        image: f('interview-behavioral'),
        tags: ['System design', 'React', 'AI', 'Behavioural'],
      },
    ],
  },
  {
    id: 'keyflow',
    name: 'Keyflow',
    domain: 'm.trile.site',
    href: 'https://m.trile.site',
    accent: 'var(--amber)',
    hex: 0xffb347,
    tagline: 'Learn piano with falling notes, from your first key to Für Elise, in stunning themes like fire and candy.',
    aiFeature: 'A smart hand guide reads the fingering and shows which finger to use, and when and how far to move.',
    cover: f('keyflow-hands'),
    highlights: ['MIDI keyboard', 'Computer keys', 'Touchscreen', '9 themes'],
    features: [
      {
        title: 'A hand guide that reads the fingering',
        body: 'Every note carries its finger number. Hand diagrams light up the finger to use and arrows show when and how far to move your hand.',
        image: f('keyflow-frost'),
        tags: ['Finger numbers', 'Hand moves', 'Both hands'],
      },
      {
        title: 'A learning path with stars',
        body: 'Two tracks, step by step: Lessons take you from finding middle C to Für Elise, and Hand moves train reaching, jumping and crossing.',
        image: f('keyflow-path'),
        tags: ['Lessons', 'Hand moves', 'Milestones'],
      },
      {
        title: '104 songs, easiest first',
        body: 'From Hot Cross Buns to Moonlight Sonata. Watch it played, let it wait for you, or play along at full speed.',
        image: f('keyflow-songs'),
        tags: ['Watch', 'Wait', 'Play'],
      },
      {
        title: 'Free play with fireworks',
        body: 'Plug in a MIDI keyboard or use your computer keys and notes rise as you play.',
        image: f('keyflow-free'),
        tags: ['MIDI', 'Jam'],
      },
      {
        title: 'Add any song',
        body: 'Search a MIDI archive, drop in your own file, or ask ChatGPT or Claude to write a simple tune and paste it in.',
        image: f('keyflow-add'),
        tags: ['MIDI files', 'Ask a chatbot'],
      },
    ],
    gallery: {
      title: 'Nine themes, one keyboard',
      body: 'Inferno, Enchanted, Frost Kingdom, Candy Land, Synthwave, Anime, The Matrix, Concert Hall and Paper.',
      items: [
      { label: 'Synthwave', image: f('keyflow-synthwave') },
      { label: 'Frost Kingdom', image: f('theme-frost') },
      { label: 'Candy Land', image: f('keyflow-candy') },
      { label: 'The Matrix', image: f('theme-matrix') },
      { label: 'Enchanted', image: f('theme-enchanted') },
      { label: 'Anime', image: f('theme-anime') },
      { label: 'Candy Land', image: f('theme-candy') },
      { label: 'Synthwave', image: f('theme-synthwave') },
      ],
    },
  },
]

/** textures for the 3D hero, grouped by app so we can tint borders */
export const HERO_TEXTURES: { app: string; src: string }[] = [
  { app: 'voca', src: '/features/tex-voca-flashcards.jpg' },
  { app: 'dreamer', src: '/features/tex-dreamer-today.jpg' },
  { app: 'interview', src: '/features/tex-interview-question.jpg' },
  { app: 'keyflow', src: '/features/tex-keyflow-hands.jpg' },
  { app: 'voca', src: '/features/tex-voca-world.jpg' },
  { app: 'dreamer', src: '/features/tex-dreamer-challenge.jpg' },
  { app: 'newtab', src: '/features/tex-newtab-search.jpg' },
  { app: 'keyflow', src: '/features/tex-keyflow-synthwave.jpg' },
  { app: 'voca', src: '/features/tex-voca-shadowing.jpg' },
  { app: 'dreamer', src: '/features/tex-dreamer-week.jpg' },
  { app: 'interview', src: '/features/tex-interview-playground.jpg' },
  { app: 'keyflow', src: '/features/tex-keyflow-frost.jpg' },
  { app: 'newtab', src: '/features/tex-newtab-home.jpg' },
  { app: 'voca', src: '/features/tex-voca-roleplay.jpg' },
  { app: 'keyflow', src: '/features/tex-keyflow-candy.jpg' },
  { app: 'newtab', src: '/features/tex-newtab-widgets.jpg' },
  { app: 'keyflow', src: '/features/tex-keyflow-free.jpg' },
]
