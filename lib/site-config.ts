export const siteConfig = {
  brandName: "Recall AI",
  domain: "https://recall.ai",
  tagline: "The search engine for your own memory.",
  description:
    "Recall AI indexes everything you've said and written — conversations, meetings, and notes — so a single question brings the right moment back. Search your memory, not your apps.",

  hero: {
    eyebrow: "Recall AI",
    // Scrub-cinematic chapters (>=3) driven by ScrollCanvas progress.
    chapters: [
      {
        at: 0,
        eyebrow: "Recall AI",
        headlineLines: ["Everything you've", "said and noted."],
        subline: "Conversations, meetings, notes — captured the moment they happen.",
      },
      {
        at: 0.4,
        eyebrow: "The problem",
        headlineLines: ["Scattered across", "a hundred apps."],
        subline: "It's all in there somewhere. Finding it is the hard part.",
      },
      {
        at: 0.75,
        eyebrow: "The fix",
        headlineLines: ["One question", "brings it back."],
        subline: "Ask in plain language. Recall finds the exact moment — instantly.",
        cta: { label: "Start recalling", href: "#contact" },
      },
    ],
  },

  cta: {
    label: "Start recalling",
    href: "#contact",
    secondaryLabel: "See how it works",
    secondaryHref: "#how",
  },

  features: [
    {
      title: "Conversation search",
      body: "Find any message, meeting, or call by what was said — not which app you said it in.",
    },
    {
      title: "Note recall",
      body: "Your notes, indexed by meaning. Ask a question and get the exact passage back.",
    },
    {
      title: "Ask, don't scroll",
      body: "Natural-language questions across everything you've captured. No folders, no tags.",
    },
    {
      title: "Private by default",
      body: "Indexing runs on your device. Your memory stays yours — encrypted, never sold.",
    },
  ],

  steps: [
    {
      n: "01",
      title: "Connect",
      body: "Link your notes, chats, and meeting transcripts in a couple of clicks.",
    },
    {
      n: "02",
      title: "Index",
      body: "Recall reads everything by meaning and builds a private map of your memory.",
    },
    {
      n: "03",
      title: "Recall",
      body: "Ask a question in plain words. The right moment surfaces in milliseconds.",
    },
  ],

  about: {
    eyebrow: "Why we built it",
    headline: "Your memory deserves better than search bars.",
    body: [
      "We kept losing things we knew we'd captured — a number from a call, a decision from a thread, a half-formed idea in a note. The information existed; the recall didn't.",
      "Recall AI is the layer that remembers for you. It quietly indexes what you say and write, then hands it back the instant you reach for it. Built for everyone who thinks faster than they can file.",
    ],
  },

  faq: [
    {
      q: "What can Recall actually search?",
      a: "Conversations, meeting transcripts, voice notes, and written notes you connect. If it was said or written, Recall can find it by meaning.",
    },
    {
      q: "Is my data private?",
      a: "Yes. Indexing happens on your device and sync is end-to-end encrypted. We never sell or train public models on your memory.",
    },
    {
      q: "Which apps does it connect to?",
      a: "Popular note and messaging tools at launch, with an open import for everything else. Connect what you use and ignore the rest.",
    },
  ],

  contact: {
    email: "hello@recall.ai",
    location: "San Francisco, CA",
    formNote: "Join the early-access list. We'll reach out when your spot opens.",
  },

  socials: [
    { platform: "twitter", url: "https://twitter.com/recall_ai" },
    { platform: "linkedin", url: "https://linkedin.com/company/recall-ai" },
    { platform: "github", url: "https://github.com/recall-ai" },
  ],

  nav: [
    { label: "Features", href: "#features" },
    { label: "How it works", href: "#how" },
    { label: "About", href: "#about" },
    { label: "FAQ", href: "#faq" },
  ],

  colors: {
    paper: "#F0F0EE",
    surface: "#E8E8E5",
    ink: "#2A2A2A",
    contrast: "#0A0A0A",
  },
} as const;

export type SiteConfig = typeof siteConfig;
