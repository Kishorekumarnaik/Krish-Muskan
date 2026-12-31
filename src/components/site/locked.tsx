import { useEffect, useRef, useState, type CSSProperties } from "react";
import { openVault, photoBlob, type Letter } from "@/lib/vault";
import { CountdownTiles } from "./Countdown";
import { useExperience } from "./experience";
import Fireworks from "./Fireworks";
import { Envelope, Eyebrow, GoldLock, Heart, HeartBurst, Reveal, scatter, useScrollLock, withHearts } from "./ui";

export type { Letter };

const wait = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms));

/* ------------------------------------------------------------------ */
/* Letter paper (shared by the main letter and the private letter)      */
/* ------------------------------------------------------------------ */

export function LetterPaper({ letter, tone = "ivory" }: { letter: Letter; tone?: "ivory" | "wine" }) {
  const step = (i: number): CSSProperties => ({ animationDelay: `${0.5 + i * 0.5}s` });
  const count = letter.paragraphs.length;
  return (
    <article className={`paper paper-letter ${tone === "wine" ? "paper-wine" : ""}`}>
      <span className="paper-orn" aria-hidden="true"><Heart /></span>
      <p className="paper-salutation" style={step(0)}>{withHearts(letter.salutation)}</p>
      {letter.paragraphs.map((text, i) => (
        <p key={i} className="paper-p" style={step(i + 1)}>{withHearts(text)}</p>
      ))}
      <p className="paper-signoff" style={step(count + 1)}>{withHearts(letter.signOff)}</p>
      <p className="paper-signature" style={step(count + 2)}>{withHearts(letter.signature)}</p>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* XXI · The midnight surprise (locked section)                         */
/* ------------------------------------------------------------------ */

const VAULT_HEARTS = scatter(9, 5);

export function PhotoSurprise({ onReveal }: { onReveal: () => void }) {
  const { unlocked } = useExperience();
  return (
    <section id="surprise" className="section sec-surprise">
      <div className="wrap-md">
        <Reveal variant="zoom" className="vault" data-open={unlocked ? "true" : "false"}>
          <div className="vault-inner">
            <div className="vault-hearts" aria-hidden="true">
              {VAULT_HEARTS.map((h, i) => (
                <Heart key={i} style={{ left: `${h.x}%`, "--dur": `${7 + h.r * 6}s`, "--delay": `${-h.d * 10}s`, "--size": `${10 + h.d * 14}px` } as CSSProperties} />
              ))}
            </div>
            <Eyebrow>Chapter XXI · The Midnight Surprise</Eyebrow>
            <GoldLock open={unlocked} />
            <h2 className="h-display">Someone Very Special Is Waiting Behind This Surprise... <Heart /></h2>
            <p className="lead">One memory. A million feelings. A surprise made just for you.</p>
            {unlocked ? (
              <>
                <p className="vault-status gold-text">Your Special Memory Is Unlocked.</p>
                <button type="button" className="btn-gold btn-lg" onClick={onReveal}>
                  Reveal Your Midnight Surprise <Heart />
                </button>
              </>
            ) : (
              <>
                <CountdownTiles compact />
                <p className="vault-status">Your Special Memory Unlocks At Midnight.</p>
                <p className="fine">January 1, 2027 · 12:00 AM IST. Sealed safely until then.</p>
              </>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* XXII · The love letter                                               */
/* ------------------------------------------------------------------ */

export function LoveLetter() {
  const { unlocked } = useExperience();
  const [stage, setStage] = useState<"sealed" | "opening" | "open">("sealed");
  const [letter, setLetter] = useState<Letter | null>(null);
  const [error, setError] = useState("");

  const openLetter = async () => {
    if (stage !== "sealed") return;
    setError("");
    setStage("opening");
    try {
      await wait(2000);
      // The letter is only unscrambled once the clock has passed midnight IST.
      setLetter(openVault().main);
      setStage("open");
    } catch {
      setStage("sealed");
      setError("The letter couldn't be opened just now. Please try again in a moment.");
    }
  };

  return (
    <section id="letter" className="section sec-letter">
      <div className="wrap-md text-center">
        <Reveal>
          <Eyebrow>Chapter XXII · The Letter</Eyebrow>
          <h2 className="h-display">A Letter Written From My Heart... <Heart /></h2>
        </Reveal>

        {stage !== "open" ? (
          <Reveal delay={150} className="letter-stage">
            <div className={`letter-env ${unlocked && stage === "sealed" ? "floaty" : ""}`}>
              <Envelope open={stage === "opening"} size="xl" />
            </div>
            {unlocked ? (
              <>
                <p className="lead">The new year is here, and so is everything I wanted to tell you.</p>
                <button type="button" className="btn-gold btn-lg" onClick={openLetter} disabled={stage === "opening"}>
                  {stage === "opening" ? "Opening..." : <>Open My Letter <Heart /></>}
                </button>
              </>
            ) : (
              <>
                <p className="lead">Something special is waiting for you. This letter will open when the new year begins.</p>
                <CountdownTiles compact />
                <p className="fine">Sealed until 12:00 AM IST on January 1, 2027.</p>
              </>
            )}
            {error ? <p role="alert" className="form-error">{error}</p> : null}
          </Reveal>
        ) : null}

        {stage === "open" && letter ? (
          <div className="letter-open">
            <HeartBurst count={26} />
            <LetterPaper letter={letter} />
          </div>
        ) : null}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Midnight greeting                                                    */
/* ------------------------------------------------------------------ */

export function Celebration({ onSurprise, onClose }: { onSurprise: () => void; onClose: () => void }) {
  useScrollLock(true);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="overlay celebration" role="dialog" aria-modal="true" aria-label="Happy New Year 2027">
      <Fireworks />
      <div className="overlay-inner">
        <p className="eyebrow"><span>12:00 AM · 1 January 2027 · India</span></p>
        <h2 className="celebrate-title">
          <span>Happy New Year</span>
          <strong className="gold-text">2027</strong>
          <span>My Love <Heart /></span>
        </h2>
        <p className="lead">The new year has begun, and everything I was saving for this moment is now yours.</p>
        <div className="btn-row">
          <button type="button" className="btn-gold btn-lg" onClick={onSurprise} autoFocus>
            Open Your Midnight Surprise <Heart />
          </button>
          <button type="button" className="btn-ghost" onClick={onClose}>Continue Our Story</button>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* The cinematic photograph reveal                                      */
/* ------------------------------------------------------------------ */

type RevealData = {
  hasPhoto: boolean;
  messages: { greeting: string; line: string; paragraph: string; final: string; signature: string };
};

// When each beat of the sequence appears (milliseconds after everything has loaded).
const BEATS = [400, 2600, 4800, 8200, 10200, 13800, 16000];

export function PhotoReveal({ onClose, onLetter }: { onClose: () => void; onLetter: () => void }) {
  const [data, setData] = useState<RevealData | null>(null);
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [step, setStep] = useState(0);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);

  useScrollLock(true);

  // Words and photograph are unscrambled only now, once the clock has passed midnight IST.
  useEffect(() => {
    let objectUrl: string | null = null;
    try {
      const sealed = openVault();
      const blob = photoBlob();
      objectUrl = blob ? URL.createObjectURL(blob) : null;
      setPhotoUrl(objectUrl);
      setData({ hasPhoto: !!blob, messages: sealed.reveal });
    } catch {
      setError("Your surprise couldn't be loaded just now. Please try again.");
    }
    return () => {
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [attempt]);

  useEffect(() => {
    if (!data) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ids = BEATS.map((ms, i) => window.setTimeout(() => setStep(i + 1), reduced ? 100 + i * 150 : ms));
    return () => ids.forEach((id) => window.clearTimeout(id));
  }, [data]);

  useEffect(() => {
    if (step < 3) return;
    refs.current[step]?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [step]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const setRef = (index: number) => (el: HTMLElement | null) => {
    refs.current[index] = el;
  };

  return (
    <div className="overlay reveal" role="dialog" aria-modal="true" aria-label="Your midnight surprise">
      <Fireworks className="reveal-fireworks" />
      <button type="button" className="overlay-close" onClick={onClose} aria-label="Close the surprise">
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
      </button>

      <div className="reveal-column">
        {error ? (
          <div className="reveal-wait">
            <p className="lead" role="alert">{error}</p>
            <div className="btn-row">
              <button type="button" className="btn-gold" onClick={() => { setError(""); setAttempt((n) => n + 1); }}>Try Again</button>
              <button type="button" className="btn-ghost" onClick={onClose}>Close</button>
            </div>
          </div>
        ) : !data ? (
          <div className="reveal-wait" role="status">
            <GoldLock />
            <p className="caps-note">Unlocking your memory...</p>
          </div>
        ) : (
          <>
            <div className="reveal-lock" data-small={step >= 2 ? "true" : "false"}>
              <GoldLock open={step >= 1} />
            </div>

            {step >= 2 ? (
              <h2 ref={setRef(2)} className="reveal-greeting gold-text">{withHearts(data.messages.greeting)}</h2>
            ) : null}

            {step >= 3 ? (
              <figure ref={setRef(3)} className="frame">
                <div className="frame-inner">
                  {photoUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={photoUrl} alt="Krish and Muskan together — our photograph" />
                  ) : (
                    <div className="frame-empty">
                      <span className="frame-mono">K <Heart /> M</span>
                      <p>Our memory, kept safely in my heart.</p>
                    </div>
                  )}
                </div>
              </figure>
            ) : null}

            {step >= 4 ? <p ref={setRef(4)} className="reveal-line">{data.messages.line}</p> : null}
            {step >= 5 ? <p ref={setRef(5)} className="reveal-text">{data.messages.paragraph}</p> : null}
            {step >= 6 ? (
              <div ref={setRef(6)} className="reveal-final">
                <p className="gold-text">{data.messages.final}</p>
                <p className="reveal-sign">{withHearts(data.messages.signature)}</p>
              </div>
            ) : null}
            {step >= 7 ? (
              <div ref={setRef(7)} className="btn-row reveal-actions">
                <button type="button" className="btn-gold" onClick={onLetter}>Now Read My Letter <Heart /></button>
                <button type="button" className="btn-ghost" onClick={onClose}>Return To Our Story</button>
              </div>
            ) : null}
          </>
        )}
      </div>
    </div>
  );
}
