/**
 * The two letters and the words of the midnight reveal.
 * Only scripts/build-html.mjs reads this file. It scrambles these words before placing them
 * in the HTML file, so they are not readable there as plain text.
 * Edit the words here, then run:  node scripts/build-html.mjs
 */

export const MAIN_LETTER = {
  salutation: "My Darling Muskan, ❤️",
  paragraphs: [
    "As we step into another beautiful year, I want you to know how incredibly special you are to me.",
    "You are not just someone I love; you are the person who makes my ordinary days feel extraordinary. Your smile brings happiness to my heart, your presence gives me peace, and your love makes my world more beautiful.",
    "I don't know what every day of this new year will bring, but I know one thing: I want to keep making memories with you, supporting your dreams, sharing laughter, overcoming challenges and loving you more with every passing day.",
    "I may not always find the perfect words to express my feelings, but please remember that you hold a place in my heart that nobody else could ever replace.",
    "My biggest wish for 2027 is to see you happy, healthy, successful and smiling every single day.",
    "No matter how many years pass, I hope I never stop finding new reasons to fall in love with you.",
    "Happy New Year, My Princess. ❤️",
  ],
  signOff: "Forever Yours,",
  signature: "Krish ❤️",
};

/** Every line is kept exactly as written; consecutive lines are only grouped into flowing paragraphs. */
const PRIVATE_LINES = [
  [
    "I don't just want to love you from a distance. I want to wake up beside you, pull you closer, kiss your forehead and remind you every morning that you're my favourite human.",
  ],
  [
    "I want every version of you, baby. The innocent one, the naughty one, the emotional one, the crazy one and the one you show only when we're alone.",
    "I want to be the reason behind your butterflies, your uncontrollable smiles and those little moments when you suddenly blush thinking about me.",
  ],
  [
    "Sometimes I don't even want to talk. I just want to pull you close by your waist, look into your eyes, kiss you slowly and let my actions tell you everything my words cannot.",
    "I crave your hugs, your kisses, your touch and that beautiful feeling of being so close to you that nothing else matters.",
  ],
  [
    "I want those midnight kisses, those long embraces, those whispered naughty conversations and those moments when neither of us wants to let go.",
  ],
  [
    "Baby, you have absolutely no idea how difficult it is to behave innocently when my mind is full of thoughts about kissing you.",
    "I have a very innocent face, baby, but you should never underestimate the thoughts you put inside my head. 😏",
  ],
  [
    "One day, I want to turn all those late-night fantasies and naughty conversations into beautiful memories together.",
    "I want to steal your lipstick with kisses and leave you smiling, blushing and asking for one more.",
  ],
  [
    "I don't just want your attention. I want those moments when you look at me and forget what you were about to say.",
    "I want to explore every little part of your personality, learn every little thing that makes you happy and love you in ways that make you feel safe, desired and appreciated.",
  ],
  [
    "I want a love where we can be childish together, deeply emotional together, shamelessly romantic together and completely ourselves behind closed doors.",
  ],
  ["I want to grow old with you, but until then, I have an endless number of kisses to give you."],
  [
    "I don't just want your love. I want your closeness, your warmth, your kisses, your hugs and every beautiful little moment that belongs only to us.",
    "I want to hold your waist, pull you closer, look into those beautiful eyes and kiss you like I've been waiting a lifetime for that moment.",
  ],
  [
    "I want our innocent conversations to turn into naughty smiles, our hugs to last a little longer and our kisses to make us forget about the world outside.",
    "I want to love you emotionally, romantically, passionately and in every way that makes you feel wanted.",
  ],
  [
    "And baby, I hope you understand one thing: I'm not just attracted to your beauty. I'm completely in love with the woman behind that beauty.",
    "I want your heart, your trust, your laughter, your dreams and a lifetime of beautiful intimacy with you.",
  ],
  ["I don't just want a moment with you. I want a thousand lifetimes of moments with you."],
];

export const PRIVATE_LETTER = {
  salutation: "My Muskan, ❤️",
  paragraphs: PRIVATE_LINES.map((lines) => lines.join(" ")),
  signOff: "Yours, in every possible way,",
  signature: "Krish. ❤️",
};

/** Words shown during the midnight photograph reveal — also sealed until the unlock. */
export const REVEAL_MESSAGES = {
  greeting: "HAPPY NEW YEAR 2027, MY MUSKAN! ❤️",
  line: "MY FAVOURITE PLACE IS WHEREVER YOU ARE.",
  paragraph:
    "Out of all the beautiful moments life could give me, having you in my life is one of my favourite blessings. I want to create countless more memories with you. This picture is just one memory, but my wish is to make every new year more beautiful with you by my side.",
  final: "ONE PICTURE. A MILLION FEELINGS. ENDLESS LOVE.",
  signature: "Forever Yours, Krish ❤️",
};
