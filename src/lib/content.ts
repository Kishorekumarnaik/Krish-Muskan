/**
 * Public website copy. Everything in this file may be read by anyone who opens the HTML file.
 * (The two letters and the reveal words are NOT here — they live in content/letters.mjs.)
 * Edit the words below to change what the website says.
 */
export const SITE_TEXTS = {
  openingTitle: "Something Special For Someone Special...",
  openingSubtitle: "An unforgettable little world created with all my love, just for you.",
  openingButton: "Open Your Surprise ❤️",
  heroHeading: "HAPPY NEW YEAR 2027, MY LOVE ❤️",
  heroDedication: "To My Beautiful Shaik Muskan",
  heroQuote: "Another year begins, but my favourite part of every year will always be you.",
  journeyHeading: "Our Journey, Our Memories, Our Forever",
  missYouMessage:
    "Sometimes I wish I could pause everything, come straight to you, hold you close and stay there for a while. Until that moment comes, remember that even when we're apart, you're always somewhere in my thoughts.",
  reminderMessage:
    "Hey, beautiful. Just a reminder that you're loved, appreciated, precious and irreplaceable. You don't have to be perfect to be my favourite person. You just have to be you. And I hope you never forget that.",
  oneWishMessage:
    "I would give you the ability to see yourself through my eyes, because only then would you understand how incredibly beautiful, precious and special you are to me.",
  songTitle: "This Song Always Reminds Me Of You ❤️",
  /** Shown under the song title in the player. Leave empty to hide it. */
  songArtist: "",
  footerLine1: "Made With Endless Love ❤️",
  footerLine2: "KRISH × MUSKAN | OUR STORY, OUR FOREVER.",
  footerLine3: "Entering 2027 With You In My Heart.",
};

export type SiteTexts = typeof SITE_TEXTS;

export type Milestone = { id: number; title: string; dateLabel: string; description: string };

/**
 * The relationship timeline. No dates or real-life events are invented here:
 * `dateLabel` is empty (the website then shows "Memory I, II, III...") and the
 * descriptions are gentle placeholders. Replace them with the real story.
 */
export const MILESTONES: Milestone[] = [
  { id: 1, title: "The Day We First Met", dateLabel: "", description: "Some days look ordinary until you realise, much later, that everything quietly began there." },
  { id: 2, title: "Our First Conversation", dateLabel: "", description: "A few simple words that somehow turned into my favourite habit." },
  { id: 3, title: "The Day You Became Special", dateLabel: "", description: "There was a moment when you stopped being someone I knew and became someone I couldn't imagine my days without." },
  { id: 4, title: "Our Favourite Memories", dateLabel: "", description: "The little moments we still smile about, long after they've passed." },
  { id: 5, title: "Our Unforgettable Moments", dateLabel: "", description: "The ones my heart keeps exactly as they happened." },
  { id: 6, title: "Our Journey Into 2027", dateLabel: "", description: "A new year, the same us, and so many beautiful chapters still waiting to be written." },
];
