import { useState, type CSSProperties } from "react";
import { CountdownTiles } from "@/components/site/Countdown";
import { useExperience } from "@/components/site/experience";
import { LetterPaper } from "@/components/site/locked";
import { Envelope, Eyebrow, Heart, HeartBurst, scatter } from "@/components/site/ui";
import { openVault, type Letter } from "@/lib/vault";

const HEARTS = scatter(12, 3);

function GlowHearts() {
  return (
    <div className="private-hearts" aria-hidden="true">
      {HEARTS.map((h, i) => (
        <Heart key={i} style={{ left: `${h.x}%`, "--dur": `${12 + h.r * 10}s`, "--delay": `${-h.d * 20}s`, "--size": `${10 + h.d * 16}px` } as CSSProperties} />
      ))}
    </div>
  );
}

/** The private room. No password; the letter opens at midnight IST like everything else. */
export function PrivateRoom() {
  const { unlocked, goTo } = useExperience();
  const [stage, setStage] = useState<"sealed" | "opening" | "open">("sealed");
  const [letter, setLetter] = useState<Letter | null>(null);
  const [error, setError] = useState("");

  const open = async () => {
    if (stage !== "sealed") return;
    setError("");
    setStage("opening");
    try {
      await new Promise((resolve) => window.setTimeout(resolve, 2100));
      // The letter is only unscrambled once the clock has passed midnight IST.
      setLetter(openVault().private);
      setStage("open");
    } catch {
      setStage("sealed");
      setError("The letter couldn't be opened just now. Please try again in a moment.");
    }
  };

  return (
    <main className="private-page">
      <GlowHearts />
      <div className="private-top">
        <button type="button" onClick={() => goTo("story")}>← Our story</button>
      </div>

      <div className="private-room">
        <Eyebrow>Just Us Two</Eyebrow>
        <h1 className="h-display">Behind Closed Doors — Just Us Two <span className="emoji">🔥</span></h1>
        <p className="lead door-intro">Some feelings are too personal to share with the world...</p>

        {stage !== "open" ? (
          <div className="letter-stage">
            <div className={`letter-env ${unlocked && stage === "sealed" ? "floaty" : ""}`}>
              <Envelope open={stage === "opening"} size="xl" />
            </div>
            <h2 className="private-sub">A Private Letter, Just For You... <Heart /></h2>
            {unlocked ? (
              <>
                <p className="lead">2027 has begun. This one was written only for your eyes.</p>
                <button type="button" className="btn-gold btn-lg" onClick={open} disabled={stage === "opening"}>
                  {stage === "opening" ? "Opening..." : <>Open Our Private Letter <Heart /></>}
                </button>
              </>
            ) : (
              <>
                <p className="lead">Some feelings deserve their own special moment. This letter opens when 2027 begins.</p>
                <CountdownTiles compact />
                <p className="fine">Sealed until 12:00 AM IST on January 1, 2027.</p>
              </>
            )}
            {error ? <p role="alert" className="form-error">{error}</p> : null}
          </div>
        ) : null}

        {stage === "open" && letter ? (
          <div className="letter-open">
            <HeartBurst count={26} />
            <LetterPaper letter={letter} tone="wine" />
          </div>
        ) : null}
      </div>
    </main>
  );
}
