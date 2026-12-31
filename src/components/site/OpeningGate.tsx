import { useEffect, useRef, useState } from "react";
import { useExperience } from "./experience";
import { Eyebrow, Heart, HEART_PATH, useScrollLock, withHearts } from "./ui";

type Phase = "idle" | "leaving" | "welcome" | "fading" | "gone";

/**
 * Full-screen opening. Her tap on the button is the user gesture that lets the song
 * start (browsers block autoplay), begins the petals and hearts, and opens the story.
 */
export default function OpeningGate({ title, subtitle, button }: { title: string; subtitle: string; button: string }) {
  const { play, setOpened, opened } = useExperience();
  const [phase, setPhase] = useState<Phase>(opened ? "gone" : "idle");
  const timers = useRef<number[]>([]);

  useScrollLock(phase !== "gone");

  useEffect(() => {
    if (!opened) {
      try {
        window.history.scrollRestoration = "manual";
      } catch {
        /* noop */
      }
      window.scrollTo(0, 0);
    }
    const pending = timers.current;
    return () => pending.forEach((id) => window.clearTimeout(id));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const begin = () => {
    if (phase !== "idle") return;
    play(true);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const at = (ms: number, fn: () => void) => {
      timers.current.push(window.setTimeout(fn, reduced ? Math.min(ms, 300) : ms));
    };
    setPhase("leaving");
    at(750, () => setPhase("welcome"));
    at(4000, () => {
      setPhase("fading");
      setOpened(true);
    });
    at(5400, () => setPhase("gone"));
  };

  if (phase === "gone") return null;

  return (
    <div className="gate" data-phase={phase} role="dialog" aria-modal="true" aria-label="A surprise for you">
      <div className="gate-glow" aria-hidden="true" />
      <div className="gate-frame" aria-hidden="true" />

      <div className="gate-intro">
        <div className="gate-monogram" aria-hidden="true">
          <span>K</span>
          <Heart />
          <span>M</span>
        </div>
        <Eyebrow>For Shaik Muskan</Eyebrow>
        <p className="gate-title" role="heading" aria-level={2}>
          {title}
        </p>
        <p className="gate-sub">{subtitle}</p>
        <button type="button" className="btn-gold btn-lg" onClick={begin} disabled={phase !== "idle"}>
          {withHearts(button)}
        </button>
        <p className="gate-hint">Best enjoyed with sound on</p>
      </div>

      <div className="gate-welcome" aria-live="polite">
        {phase === "welcome" || phase === "fading" ? (
          <>
            <svg viewBox="0 0 24 24" className="welcome-heart" aria-hidden="true">
              <path d={HEART_PATH} pathLength={1} />
            </svg>
            <p className="eyebrow"><span>Welcome To Your Little World</span></p>
            <p className="welcome-name">My Muskan</p>
            <p className="welcome-line">Every word here was written with you in mind.</p>
          </>
        ) : null}
      </div>
    </div>
  );
}
