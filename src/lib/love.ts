/** Public romantic copy for the story sections (none of the protected letters live here). */

export type IconName =
  | "smile" | "sun" | "heart" | "hourglass" | "sparkle" | "eye" | "voice"
  | "laugh" | "wink" | "care" | "flower" | "wand" | "home" | "infinity";

export const FIVE_REASONS: { title: string; text: string; icon: IconName }[] = [
  { title: "Your Beautiful Smile", text: "Because it makes even my worst days feel better.", icon: "smile" },
  { title: "Your Happiness", text: "Because seeing you happy makes my heart happy.", icon: "sun" },
  { title: "Your Beautiful Heart", text: "Because your personality makes you even more beautiful.", icon: "heart" },
  { title: "Ordinary Moments", text: "Because even simple moments become special when they involve you.", icon: "hourglass" },
  { title: "Everything About You", text: "Because I love all the little things that make you uniquely you.", icon: "sparkle" },
];

export const FAVOURITE_THINGS: { text: string; icon: IconName }[] = [
  { text: "Your smile that makes my day.", icon: "smile" },
  { text: "Your eyes that I could look into forever.", icon: "eye" },
  { text: "Your voice that I never get tired of hearing.", icon: "voice" },
  { text: "Your laugh that makes everything feel lighter.", icon: "laugh" },
  { text: "Your little expressions that make me smile.", icon: "wink" },
  { text: "Your caring heart.", icon: "care" },
  { text: "Your beautiful personality.", icon: "flower" },
  { text: "The way you make ordinary moments special.", icon: "wand" },
  { text: "Your presence that makes me feel at home.", icon: "home" },
  { text: "Simply being you.", icon: "infinity" },
];

export const NEVER_FORGET = [
  "You are incredibly special.",
  "You are beautiful inside and out.",
  "You deserve all the happiness in this world.",
  "You will always have someone cheering for you.",
  "You mean more to me than words can express.",
];

export const PROMISES: { title: string; note: string }[] = [
  { title: "I promise to love you.", note: "On the easy days, and even more on the difficult ones." },
  { title: "I promise to respect you.", note: "Your voice, your choices, your boundaries and your pace." },
  { title: "I promise to support your dreams.", note: "To be your loudest cheer and your steadiest hand." },
  { title: "I promise to protect our trust.", note: "With honesty, even when honesty takes courage." },
  { title: "I promise to celebrate your happiness.", note: "Every win, big or small, as if it were my own." },
  { title: "I promise to create countless beautiful memories with you.", note: "So that every year gives us more to smile about." },
];

export const WISHLIST = [
  "More beautiful conversations.",
  "More laughter together.",
  "More unforgettable memories.",
  "More spontaneous surprises.",
  "More celebrations.",
  "More understanding.",
  "More love and affection.",
  "More reasons to be proud of each other.",
  "More moments together.",
  "A stronger and happier relationship.",
];

export const SCENES = [
  "Watching the stars together.",
  "Long conversations at midnight.",
  "Laughing over silly little things.",
  "Holding hands during a quiet walk.",
  "Celebrating each other's achievements.",
  "Travelling and discovering beautiful places.",
  "Making memories on ordinary days.",
  "Growing older while still finding reasons to smile together.",
];

export const OPEN_WHEN: { title: string; short: string; paragraphs: string[] }[] = [
  {
    title: "Open When You Miss Me",
    short: "you miss me",
    paragraphs: [
      "If you're reading this, it means you're missing me. And I want you to know that somewhere, at this very moment, I'm probably missing you too.",
      "Close your eyes for a second. Think of the last time we laughed together. That feeling is still here; distance never took it away.",
      "I'm only one call, one message, one heartbeat away. And every day that passes is one day closer to the next time I get to see you.",
      "Until then, keep this with you: you are missed, you are thought of, and you are loved far more than you know.",
    ],
  },
  {
    title: "Open When You Feel Sad",
    short: "you feel sad",
    paragraphs: [
      "My love, I'm so sorry today feels heavy. You don't have to be strong right now, and you don't have to explain anything. It's okay to feel what you feel.",
      "But please remember this: one hard day does not undo how wonderful you are. You have made it through every difficult day so far. Every single one.",
      "Drink some water, breathe slowly and let yourself rest.",
      "And when you're ready, come to me. I can't promise to fix everything, but I can promise you'll never have to carry it alone.",
    ],
  },
  {
    title: "Open When You Need A Smile",
    short: "you need a smile",
    paragraphs: [
      "Here is your official reminder that somebody out there thinks you are the most adorable person on this planet. Yes, you. Even right now. Even with that expression on your face.",
      "Think about how ridiculous I look when I'm trying to impress you. Think about our silliest conversation.",
      "And think about the fact that your name literally means \"smile\", so technically you have no choice.",
      "There it is. That smile. That's my favourite thing in the whole world. Please wear it for the rest of the day.",
    ],
  },
  {
    title: "Open When You Feel Alone",
    short: "you feel alone",
    paragraphs: [
      "I know there are moments when the world goes quiet and it feels like nobody understands. But you are not alone. Not for a second.",
      "You have someone who thinks about you in the middle of ordinary days, who is proud of you for things you don't even notice, and who would cross any distance just to sit beside you in silence.",
      "Whenever loneliness tries to convince you otherwise, read this again: you have me. Today, tomorrow and for as long as you'll let me stay.",
    ],
  },
  {
    title: "Open When You Want To Know How Much I Love You",
    short: "you want to know how much I love you",
    paragraphs: [
      "I've tried to measure it, and I can't.",
      "I love you more than the longest conversation we've ever had, more than every song that reminds me of you, more than all the stars I'd happily count just to keep you talking a little longer.",
      "I love you on your brightest days and on the days you can't find your own light. I love who you are, who you were and who you're still becoming.",
      "If you ever wonder how much, look at everything I've built here, and know that it still doesn't come close.",
    ],
  },
];

export const HUNDRED_REASONS: string[] = [
  // 1 – 10
  "The way your eyes light up when you talk about something you love.",
  "How you say my name like it's something worth keeping safe.",
  "Your laugh. The real one, the one you can't hold back.",
  "The way a single message from you can change the colour of my whole day.",
  "How you care about people quietly, without ever needing credit for it.",
  "Your stubbornness, which I secretly admire more than I admit.",
  "The little pause before you smile, as if happiness is sneaking up on you.",
  "How brave you are, even on the days you don't feel brave at all.",
  "The way you remember the small things I say and bring them back weeks later.",
  "Your voice when you're sleepy. Soft, slow and completely adorable.",
  // 11 – 20
  "How you make silence feel comfortable instead of empty.",
  "The way you get excited about tiny things, like good food or a pretty sky.",
  "Your honesty, even when the truth is not the easiest thing to say.",
  "How you forgive, even when holding a grudge would be simpler.",
  "The way you look when you're concentrating and don't know I've noticed.",
  "Your kindness to strangers who will never be able to return it.",
  "How you make me want to become a better man without ever asking me to.",
  "The way you scold me, because even that sounds like care.",
  "Your dreams, and the fire in your voice when you describe them.",
  "How you can be strong and soft in the very same moment.",
  // 21 – 30
  "The way you say \"nothing\" when it's clearly something, and how you let me find out anyway.",
  "Your patience with me on the days I'm difficult to understand.",
  "How every song about love started making sense after you.",
  "The way you celebrate my small wins as if they were enormous.",
  "Your curiosity, and the questions that make me stop and think.",
  "How you turn an ordinary conversation into my favourite part of the day.",
  "The way you tease me, and that mischievous look that comes with it.",
  "Your faith in good things, even when the world gives you reasons to doubt.",
  "How safe my secrets feel with you.",
  "The way you say goodnight, like you're tucking the whole day in.",
  // 31 – 40
  "Your little habits that you think nobody notices. I notice. I adore them.",
  "How you listen. Fully, as if nothing else exists for a while.",
  "The way you never pretend to be someone you're not.",
  "Your smile in photographs, and the even better one the camera never catches.",
  "How you worry about whether I've eaten, slept or rested.",
  "The way my name looks next to yours.",
  "Your gentle heart, which feels everything a little more deeply than most.",
  "How you make \"I'm here\" sound like a promise.",
  "The way you try, again and again, even when things are hard.",
  "Your moods. All of them, because each one is still you.",
  // 41 – 50
  "How a bad day gets smaller the moment you ask about it.",
  "The way you light up a room without ever trying to.",
  "Your random thoughts at odd hours that I'd never trade for sleep.",
  "How you believe in me on the days I forget how to believe in myself.",
  "The way you say sorry, and the way you accept mine.",
  "Your little victories, which make me prouder than my own.",
  "How you make even waiting feel worthwhile.",
  "The way you notice when something is wrong before I say a word.",
  "Your elegance. Not just in how you look, but in how you carry yourself.",
  "Halfway through this list and I'm only getting started. That's a reason too.",
  // 51 – 60
  "How you make \"home\" a feeling instead of a place.",
  "The way you sing along to songs, right notes or wrong.",
  "Your typing style, your favourite emojis, even your typos.",
  "How you never make me feel small for feeling too much.",
  "The way you get shy when I compliment you, which only makes me want to do it more.",
  "Your determination once you've decided something truly matters.",
  "How you find something to be grateful for, even on heavy days.",
  "The way you explain the things you love, with your whole heart in it.",
  "Your warmth, which reaches me even from far away.",
  "How you turned \"someday\" into something I can actually picture.",
  // 61 – 70
  "The way you ask \"did you reach safely?\" and mean every word.",
  "Your little frown when you're pretending to be angry with me.",
  "How easy it is to be myself around you.",
  "The way you remember details that I'm embarrassed to forget.",
  "Your sense of humour, and how it always catches me off guard.",
  "How you make ordinary places feel like somewhere I'd want to return to.",
  "The way you hold on to hope.",
  "Your loyalty to the people you love.",
  "How you make me laugh at myself.",
  "The way you say \"take care\" like it's a small prayer.",
  // 71 – 80
  "Your beautiful mind, and the way it sees things differently from everyone else.",
  "How you keep choosing kindness, even when it isn't returned.",
  "The way one photo of you can undo an entire bad mood.",
  "Your comfort, and how you calm storms you didn't even cause.",
  "How proud I feel just knowing that you're with me.",
  "The way you grow, learn and become more yourself every year.",
  "Your tiny celebrations for a good meal, a good song, a good day.",
  "How you trust me with the soft, unguarded side of you.",
  "The way you make time for me, even when your day is full.",
  "Your eyes, which somehow say what your words leave out.",
  // 81 – 90
  "How you can change my mind with a single look.",
  "The way you look after everyone else and forget to count yourself. So I'll do it for you.",
  "Your strength in moments nobody else ever sees.",
  "How the future stopped scaring me when I started imagining you in it.",
  "The way you say \"we\". My favourite word when it comes from you.",
  "Your childlike joy that the world has never managed to take away.",
  "How you inspire me without even realising it.",
  "The way you turn my overthinking into calm.",
  "Your grace when things don't go the way you planned.",
  "Your little \"good morning\" that starts my day the right way.",
  // 91 – 100
  "The way you love. Sincerely, loyally, completely.",
  "Your name. Muskan. It means smile, and it could not suit you more.",
  "How you make me believe that good things can last.",
  "The way my heart still reacts when your name appears on my screen.",
  "Your presence, which steadies me faster than any advice ever could.",
  "How you stayed gentle in a world that isn't always gentle.",
  "The way you make me feel chosen.",
  "Your yesterday, your today and every tomorrow you'll let me be part of.",
  "How loving you feels like the most natural thing I have ever done.",
  "Because you are you. And that has always been more than enough reason.",
];
