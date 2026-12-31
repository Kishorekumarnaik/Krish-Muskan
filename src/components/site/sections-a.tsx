import { IMAGES } from "@/lib/assets";
import { useRef, useState, type CSSProperties } from "react";
import type { Milestone, SiteTexts } from "@/lib/content";
import { FAVOURITE_THINGS, FIVE_REASONS, NEVER_FORGET } from "@/lib/love";
import { CountdownTiles } from "./Countdown";
import { useExperience } from "./experience";
import { Eyebrow, Heart, Icon, Reveal, ROMAN, scatter, useScrollProgress, withHearts } from "./ui";

const enter = (i: number): CSSProperties => ({ "--d": `${0.25 + i * 0.24}s` }) as CSSProperties;

/* ------------------------------------------------------------------ */
/* Hero                                                                 */
/* ------------------------------------------------------------------ */

export function Hero({ texts }: { texts: SiteTexts }) {
  const { opened } = useExperience();
  const match = texts.heroHeading.match(/^(.*?)(\d{4})[,\s]*(.*)$/);

  return (
    <section id="top" className="hero" data-on={opened ? "true" : "false"}>
      <div className="hero-bg" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={IMAGES.hero} alt="" fetchPriority="high" decoding="async" />
      </div>
      <div className="hero-veil" aria-hidden="true" />
      <div className="hero-rings" aria-hidden="true">
        <span /><span /><span />
      </div>

      <div className="hero-inner">
        <p data-enter style={enter(0)} className="hero-names">
          Krish <span>×</span> Muskan
        </p>
        <h1 className="hero-title">
          {match ? (
            <>
              <span data-enter style={enter(1)} className="hero-kicker">{match[1].trim()}</span>{" "}
              <span data-enter style={enter(2)} className="hero-year gold-text">{match[2]}</span>{" "}
              <span data-enter style={enter(3)} className="hero-kicker">{withHearts(match[3].trim())}</span>
            </>
          ) : (
            <span data-enter style={enter(1)} className="hero-kicker hero-kicker-solo">{withHearts(texts.heroHeading)}</span>
          )}
        </h1>
        <p data-enter style={enter(4)} className="hero-dedication">{texts.heroDedication}</p>
        <p data-enter style={enter(5)} className="hero-quote">&ldquo;{texts.heroQuote}&rdquo;</p>
        <a data-enter style={enter(7)} href="#countdown" className="scroll-cue" aria-label="Scroll down to begin our story">
          <span>Begin our story</span>
          <i aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Countdown                                                            */
/* ------------------------------------------------------------------ */

export function CountdownBand() {
  const { unlocked } = useExperience();
  return (
    <section id="countdown" className="section sec-countdown">
      <Reveal className="wrap-md text-center">
        <Eyebrow>{unlocked ? "The Moment Is Here" : "Counting Every Second"}</Eyebrow>
        {unlocked ? (
          <>
            <h2 className="h-display gold-text">Happy New Year 2027, My Love</h2>
            <p className="lead">Midnight has arrived in India. Everything I was saving for this moment is unlocked and waiting for you.</p>
            <div className="btn-row">
              <a className="btn-gold" href="#surprise">See Your Midnight Surprise <Heart /></a>
              <a className="btn-ghost" href="#letter">Read My Letter</a>
            </div>
          </>
        ) : (
          <>
            <h2 className="h-display">Until Our 2027 Begins</h2>
            <CountdownTiles />
            <p className="lead">At the stroke of midnight, three things I have been saving for you will open on their own.</p>
          </>
        )}
        <p className="caps-note">January 1, 2027 &nbsp;·&nbsp; 12:00 AM &nbsp;·&nbsp; India Standard Time</p>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* I · My favourite person                                              */
/* ------------------------------------------------------------------ */

const STARS = scatter(72, 7);

export function FavouritePerson() {
  return (
    <section id="favourite-person" className="section sec-chosen">
      <div className="starfield" aria-hidden="true">
        {STARS.map((s, i) => (
          <i
            key={i}
            style={{ left: `${s.x}%`, top: `${s.y}%`, "--s": `${1 + s.r * 1.6}px`, "--t": `${2.6 + s.d * 4}s`, "--o": 0.2 + s.r * 0.5 } as CSSProperties}
          />
        ))}
        <span className="chosen-star" />
      </div>
      <div className="wrap-md text-center">
        <Reveal><Eyebrow>Chapter I · My Favourite Person</Eyebrow></Reveal>
        <Reveal variant="blur" delay={120}>
          <h2 className="h-display h-xl gold-text">Out Of Everyone In This World, My Heart Chooses You.</h2>
        </Reveal>
        <Reveal delay={280}>
          <p className="lead">
            Among billions of people, somehow my heart found someone as special as you. I don&apos;t know what I did to deserve you, but I know that having you in my life is something I&apos;ll always be grateful for. You&apos;re not just my favourite person; you&apos;re one of my favourite reasons to smile.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* II · Reasons I love you                                              */
/* ------------------------------------------------------------------ */

export function ReasonsFive() {
  return (
    <section id="reasons" className="section sec-reasons">
      <div className="wrap-xl">
        <Reveal className="text-center">
          <Eyebrow>Chapter II · Five To Begin With</Eyebrow>
          <h2 className="h-display">Reasons I Love You <Heart /></h2>
          <p className="sub">I could never fit them all on one page. So here are the first five.</p>
        </Reveal>
        <div className="reason-grid">
          {FIVE_REASONS.map((reason, i) => (
            <Reveal key={reason.title} delay={i * 110} className="reason-card glass">
              <span className="reason-no" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <Icon name={reason.icon} className="reason-icon" />
              <h3>{reason.title}</h3>
              <p>{reason.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* III · Through my eyes (words light up as she scrolls)                */
/* ------------------------------------------------------------------ */

const SEE_TEXT =
  "If only you could see yourself through my eyes, you would understand why I smile whenever I think of you. You would see the beauty in your smile, the magic in your eyes, the sweetness in your heart and the little things about you that make you unforgettable. To me, you're more beautiful than you probably realise.";
const SEE_WORDS = SEE_TEXT.split(" ");

export function SeeWhatISee() {
  const ref = useRef<HTMLParagraphElement | null>(null);
  const [lit, setLit] = useState(0);
  useScrollProgress(ref, (p) => setLit(Math.round(p * SEE_WORDS.length)), { start: 0.82, end: 0.42 });

  return (
    <section id="through-my-eyes" className="section sec-see">
      <div className="see-lens" aria-hidden="true" />
      <div className="wrap-lg">
        <Reveal>
          <Eyebrow className="eyebrow-left">Chapter III · Through My Eyes</Eyebrow>
          <h2 className="h-display gold-text">I Wish You Could See What I See.</h2>
        </Reveal>
        <p ref={ref} className="lit-text">
          <span className="sr-only">{SEE_TEXT}</span>
          {SEE_WORDS.map((word, i) => (
            <span key={i} aria-hidden="true" data-lit={i < lit ? "true" : "false"}>
              {word}{" "}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* IV · My favourite things about you                                   */
/* ------------------------------------------------------------------ */

export function FavouriteThings() {
  return (
    <section id="favourite-things" className="section sec-things">
      <div className="wrap-xl">
        <Reveal className="text-center">
          <Eyebrow>Chapter IV · Ten Little Things</Eyebrow>
          <h2 className="h-display">My Favourite Things About You</h2>
          <p className="sub">The details I notice, even when you think nobody is looking.</p>
        </Reveal>
        <ul className="things-grid">
          {FAVOURITE_THINGS.map((thing, i) => (
            <Reveal as="li" key={thing.text} variant="zoom" delay={(i % 5) * 80} className="thing-card">
              <span className="thing-no" aria-hidden="true">{i + 1}</span>
              <Icon name={thing.icon} className="thing-icon" />
              <p>{thing.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* V · Our journey (editable timeline)                                  */
/* ------------------------------------------------------------------ */

export function Journey({ heading, milestones }: { heading: string; milestones: Milestone[] }) {
  const ref = useRef<HTMLOListElement | null>(null);
  useScrollProgress(ref, (p) => ref.current?.style.setProperty("--p", p.toFixed(4)), { start: 0.72, end: 0.5 });
  if (milestones.length === 0) return null;

  return (
    <section id="journey" className="section sec-journey">
      <div className="wrap-lg">
        <Reveal className="text-center">
          <Eyebrow>Chapter V · Our Story So Far</Eyebrow>
          <h2 className="h-display">{heading}</h2>
          <p className="sub">Every love story has its chapters. These are ours.</p>
        </Reveal>
        <ol ref={ref} className="timeline">
          {milestones.map((m, i) => (
            <li key={m.id} className="tl-item" data-side={i % 2 ? "right" : "left"}>
              <span className="tl-node" aria-hidden="true"><Heart /></span>
              <Reveal variant={i % 2 ? "right" : "left"} className="tl-card glass">
                <span className="tl-date">{m.dateLabel || `Memory ${ROMAN[i] ?? i + 1}`}</span>
                <h3>{m.title}</h3>
                {m.description ? <p>{m.description}</p> : null}
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* VI · The way you make my world different                             */
/* ------------------------------------------------------------------ */

export function WorldDifferent() {
  return (
    <section id="my-world" className="section sec-world">
      <div className="wrap-lg">
        <Reveal className="text-center">
          <Eyebrow>Chapter VI · Before &amp; After</Eyebrow>
          <h2 className="h-display">The Way You Make My World Different</h2>
        </Reveal>
        <div className="ba">
          <Reveal variant="left" className="ba-card ba-before">
            <span className="ba-tag">Before you</span>
            <p>Ordinary days, ordinary moments, ordinary little routines.</p>
            <div className="ba-dots" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /></div>
          </Reveal>
          <div className="ba-bridge" aria-hidden="true">
            <span /><Heart /><span />
          </div>
          <Reveal variant="right" delay={380} className="ba-card ba-after">
            <span className="ba-tag">With you</span>
            <p>More reasons to smile, more beautiful thoughts, more excitement, more warmth and someone special to look forward to.</p>
            <div className="ba-hearts" aria-hidden="true"><Heart /><Heart /><Heart /><Heart /><Heart /></div>
          </Reveal>
        </div>
        <Reveal variant="blur" delay={200}>
          <p className="ba-closing gold-text">You didn&apos;t just become part of my life. You made my life feel more beautiful.</p>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* VII · Things I never want you to forget                              */
/* ------------------------------------------------------------------ */

export function NeverForget() {
  return (
    <section id="never-forget" className="section sec-never">
      <div className="wrap-md text-center">
        <Reveal>
          <Eyebrow>Chapter VII · Keep These Close</Eyebrow>
          <h2 className="h-display">Things I Never Want You To Forget</h2>
        </Reveal>
        <ul className="never-list">
          {NEVER_FORGET.map((line, i) => (
            <Reveal as="li" key={line} variant="blur" delay={i * 90}>
              <span className="never-no" aria-hidden="true">{ROMAN[i]}</span>
              <p>{line}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
