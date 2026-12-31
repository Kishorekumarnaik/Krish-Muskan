import { IMAGES } from "@/lib/assets";
import { useEffect, useState, type CSSProperties } from "react";
import type { SiteTexts } from "@/lib/content";
import { PROMISES, WISHLIST } from "@/lib/love";
import { useExperience } from "./experience";
import { Envelope, Eyebrow, Heart, Reveal, ROMAN, withHearts } from "./ui";

/* ------------------------------------------------------------------ */
/* XVI · My promises for 2027                                           */
/* ------------------------------------------------------------------ */

export function Promises() {
  return (
    <section id="promises" className="section sec-promises">
      <div className="wrap-xl">
        <Reveal className="text-center">
          <Eyebrow>Chapter XVI · Six Vows</Eyebrow>
          <h2 className="h-display">My Promises For 2027</h2>
          <p className="sub">Not resolutions. Promises. I intend to keep every one of them.</p>
        </Reveal>
        <ul className="promise-grid">
          {PROMISES.map((promise, i) => (
            <Reveal as="li" key={promise.title} delay={(i % 3) * 110} className="promise-card">
              <span className="promise-no" aria-hidden="true">{ROMAN[i]}</span>
              <h3>{promise.title}</h3>
              <p>{promise.note}</p>
              <span className="promise-seal" aria-hidden="true"><Heart /></span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* XVII · My 2027 wishlist with you                                     */
/* ------------------------------------------------------------------ */

const WISH_KEY = "km-wishlist";

export function Wishlist() {
  const [checked, setChecked] = useState<number[]>([]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(WISH_KEY);
      const saved: unknown = raw ? JSON.parse(raw) : [];
      if (Array.isArray(saved)) setChecked(saved.filter((n): n is number => Number.isInteger(n) && n >= 0 && n < WISHLIST.length));
    } catch {
      /* noop */
    }
  }, []);

  const toggle = (index: number) =>
    setChecked((prev) => {
      const next = prev.includes(index) ? prev.filter((n) => n !== index) : [...prev, index];
      try {
        window.localStorage.setItem(WISH_KEY, JSON.stringify(next));
      } catch {
        /* noop */
      }
      return next;
    });

  return (
    <section id="wishlist" className="section sec-wishlist">
      <div className="wrap-lg">
        <Reveal className="text-center">
          <Eyebrow>Chapter XVII · My 2027 Wishlist With You</Eyebrow>
          <h2 className="h-display">My Favourite Plans For 2027 All Have You In Them.</h2>
          <p className="sub">Tap the ones you want too.</p>
        </Reveal>
        <ul className="wish-grid">
          {WISHLIST.map((wish, i) => {
            const on = checked.includes(i);
            return (
              <Reveal as="li" key={wish} delay={(i % 2) * 90}>
                <button type="button" role="checkbox" aria-checked={on} className="wish" data-on={on ? "true" : "false"} onClick={() => toggle(i)}>
                  <span className="wish-box" aria-hidden="true"><Heart /></span>
                  <span className="wish-text">{wish}</span>
                </button>
              </Reveal>
            );
          })}
        </ul>
        <p className="wish-count" aria-live="polite">
          {checked.length === WISHLIST.length
            ? "All ten. That's our 2027, then."
            : `${checked.length} of ${WISHLIST.length} chosen for our 2027`}
        </p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* XVIII · A little reminder from Krish                                 */
/* ------------------------------------------------------------------ */

export function LittleReminder({ message }: { message: string }) {
  const [open, setOpen] = useState(false);
  return (
    <section id="reminder" className="section sec-reminder">
      <div className="wrap-md text-center">
        <Reveal>
          <Eyebrow>Chapter XVIII · In Case You Forgot</Eyebrow>
          <h2 className="h-display">A Little Reminder From Krish</h2>
        </Reveal>
        <Reveal delay={150} className="reminder-stage">
          <div className={`reminder-env ${open ? "" : "floaty"}`}>
            <Envelope open={open} size="lg" />
          </div>
          {!open ? (
            <button type="button" className="btn-gold" onClick={() => setOpen(true)}>Open Your Little Reminder</button>
          ) : null}
          <div className="reminder-note" aria-live="polite">
            {open ? (
              <article className="paper paper-small">
                <p className="paper-p">{message}</p>
                <p className="paper-signature">With all my love, Krish <Heart /></p>
              </article>
            ) : null}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* XIX · If I could give you one thing                                  */
/* ------------------------------------------------------------------ */

export function OneWish({ message }: { message: string }) {
  const [shown, setShown] = useState(false);
  return (
    <section id="one-wish" className="section sec-wish">
      <div className="wish-orb" data-on={shown ? "true" : "false"} aria-hidden="true" />
      <div className="wrap-md text-center">
        <Reveal>
          <Eyebrow>Chapter XIX · One Wish</Eyebrow>
          <h2 className="h-display">If I Could Give You One Thing...</h2>
        </Reveal>
        <div className="wish-stage" aria-live="polite">
          {shown ? (
            <blockquote className="wish-quote">
              <p>&ldquo;{message}&rdquo;</p>
            </blockquote>
          ) : (
            <Reveal delay={150}>
              <button type="button" className="btn-gold" onClick={() => setShown(true)}>
                Discover My One Wish For You <Heart />
              </button>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* XX · A promise beyond New Year                                       */
/* ------------------------------------------------------------------ */

export function BeyondNewYear() {
  return (
    <section id="beyond" className="section sec-beyond">
      <div className="beyond-numeral" aria-hidden="true">MMXXVII</div>
      <div className="wrap-md text-center">
        <Reveal><Eyebrow>Chapter XX · A Promise Beyond New Year</Eyebrow></Reveal>
        <Reveal variant="blur" delay={120}>
          <h2 className="h-display">2027 Is Just Another Chapter. I Want Many More With You.</h2>
        </Reveal>
        <Reveal variant="fade" delay={220} className="years" aria-hidden="true">
          {["2027", "2028", "2029", "2030", "2031", "∞"].map((year, i) => (
            <span key={year} style={{ "--i": i } as CSSProperties}>{year}</span>
          ))}
        </Reveal>
        <Reveal delay={320}>
          <p className="lead">
            I cannot promise that every day will be perfect. But I can promise that I want to keep learning, growing, understanding and building something beautiful with you. I want us to celebrate the good days, support each other through the difficult ones and never stop appreciating the love we share.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* XXIII · Behind closed doors (entrance only — nothing private here)   */
/* ------------------------------------------------------------------ */

export function BehindDoors() {
  const { unlocked, goTo } = useExperience();
  return (
    <section id="just-us" className="section sec-doors">
      <Reveal variant="zoom" className="door-card">
        <div className="door" aria-hidden="true">
          <span className="door-light" />
          <span className="door-keyhole" />
        </div>
        <Eyebrow>Chapter XXIII · For Your Eyes Only</Eyebrow>
        <h2 className="h-display">Behind Closed Doors — Just Us Two <span className="emoji">🔥</span></h2>
        <p className="lead door-intro">Some feelings are too personal to share with the world...</p>
        <button type="button" className="btn-wine" onClick={() => goTo("private")}>Open The Door</button>
        <p className="fine">{unlocked ? "A private letter is waiting inside, just for you." : "A private letter is waiting inside. It opens when 2027 begins."}</p>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* XXIV · Final closing                                                 */
/* ------------------------------------------------------------------ */

const FINAL_WORDS = "MY TODAY, MY TOMORROW, MY FAVOURITE FOREVER — MUSKAN.".split(" ");

export function FinalClosing() {
  return (
    <section id="forever" className="section sec-final">
      <div className="final-bg" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={IMAGES.closing} alt="" loading="lazy" decoding="async" />
      </div>
      <div className="wrap-lg text-center">
        <Reveal><Eyebrow>The Last Page, For Now</Eyebrow></Reveal>
        <Reveal variant="blur" delay={120}>
          <h2 className="h-display h-xl gold-text">If I Had To Choose Again, I&apos;d Still Choose You.</h2>
        </Reveal>
        <Reveal delay={280}>
          <p className="lead">
            Different day. Different year. Different circumstances. My heart would still look for you. Because some people are not just part of our story; they become the most beautiful part of it.
          </p>
        </Reveal>
        <Reveal variant="fade" className="final-line">
          <p>
            {FINAL_WORDS.map((word, i) => (
              <span key={i} style={{ "--i": i } as CSSProperties}>{word} </span>
            ))}
            <span style={{ "--i": FINAL_WORDS.length } as CSSProperties}><Heart /></span>
          </p>
        </Reveal>
        <Reveal delay={300}>
          <p className="final-sign">Krish <span>×</span> Muskan</p>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Footer                                                               */
/* ------------------------------------------------------------------ */

export function Footer({ texts }: { texts: SiteTexts }) {
  return (
    <footer className="site-footer">
      <div className="footer-rule" aria-hidden="true" />
      <p className="footer-made">{withHearts(texts.footerLine1)}</p>
      <p className="footer-names">{texts.footerLine2}</p>
      <p className="footer-line">{texts.footerLine3}</p>
    </footer>
  );
}
