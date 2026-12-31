import { useEffect, useRef, useState } from "react";
import type { Milestone, SiteTexts } from "@/lib/content";
import { HeaderCountdown } from "./Countdown";
import { useExperience } from "./experience";
import { Celebration, LoveLetter, PhotoReveal, PhotoSurprise } from "./locked";
import OpeningGate from "./OpeningGate";
import { CountdownBand, FavouritePerson, FavouriteThings, Hero, Journey, NeverForget, ReasonsFive, SeeWhatISee, WorldDifferent } from "./sections-a";
import { Distance, FavouritePlace, HundredReasons, ImagineForever, Kisses, MissYou, OpenWhen, SmileMessage } from "./sections-b";
import { BehindDoors, BeyondNewYear, FinalClosing, Footer, LittleReminder, OneWish, Promises, Wishlist } from "./sections-c";
import { Heart, ROMAN } from "./ui";

const CHAPTERS: [string, string][] = [
  ["The Countdown", "#countdown"],
  ["Reasons I Love You", "#reasons"],
  ["Our Journey", "#journey"],
  ["100 Little Reasons", "#hundred"],
  ["Open When...", "#open-when"],
  ["My Promises For 2027", "#promises"],
  ["The Midnight Surprise", "#surprise"],
  ["My Letter To You", "#letter"],
  ["Just Us Two", "#just-us"],
];

function SiteHeader() {
  const { opened } = useExperience();
  const [menu, setMenu] = useState(false);
  const bar = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${progress})`;
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!menu) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenu(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menu]);

  return (
    <header className="site-header" data-on={opened ? "true" : "false"}>
      <span ref={bar} className="scroll-bar" aria-hidden="true" />
      <a href="#top" className="brand" aria-label="Krish and Muskan — back to the beginning">
        K <Heart /> M
      </a>
      <div className="header-right">
        <HeaderCountdown />
        <button type="button" className="menu-btn" aria-expanded={menu} aria-controls="chapter-menu" onClick={() => setMenu((v) => !v)}>
          <span className="menu-lines" aria-hidden="true"><i /><i /></span>
          <span>Chapters</span>
        </button>
      </div>
      {menu ? (
        <>
          <button type="button" className="menu-scrim" aria-label="Close the chapter menu" onClick={() => setMenu(false)} />
          <nav id="chapter-menu" className="chapter-menu glass" aria-label="Chapters">
            <p className="menu-title">Our Chapters</p>
            <ul>
              {CHAPTERS.map(([label, href], i) => (
                <li key={href}>
                  <a href={href} onClick={() => setMenu(false)}>
                    <span>{ROMAN[i]}</span>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </>
      ) : null}
    </header>
  );
}

export default function HomeExperience({ texts, milestones }: { texts: SiteTexts; milestones: Milestone[] }) {
  const { opened, unlocked, setFestive } = useExperience();
  const [overlay, setOverlay] = useState<null | "celebration" | "reveal">(null);
  const greeted = useRef(false);
  const timer = useRef<number | null>(null);

  // The New Year greeting: fires the moment the server confirms midnight on an open page,
  // or right after the opening screen for anyone arriving later (once per browser tab).
  useEffect(() => {
    if (!opened || !unlocked || greeted.current) return;
    greeted.current = true;
    let seen = false;
    try {
      seen = window.sessionStorage.getItem("km-greeted") === "1";
      window.sessionStorage.setItem("km-greeted", "1");
    } catch {
      /* noop */
    }
    if (!seen) {
      timer.current = window.setTimeout(() => setOverlay((current) => current ?? "celebration"), 900);
    }
  }, [opened, unlocked]);

  useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current);
    },
    [],
  );

  useEffect(() => {
    setFestive(overlay !== null);
    return () => setFestive(false);
  }, [overlay, setFestive]);

  const goToLetter = () => {
    setOverlay(null);
    window.setTimeout(() => document.getElementById("letter")?.scrollIntoView({ behavior: "smooth", block: "start" }), 120);
  };

  return (
    <>
      <OpeningGate title={texts.openingTitle} subtitle={texts.openingSubtitle} button={texts.openingButton} />
      <SiteHeader />

      <main id="story">
        <Hero texts={texts} />
        <CountdownBand />
        <FavouritePerson />
        <ReasonsFive />
        <SeeWhatISee />
        <FavouriteThings />
        <Journey heading={texts.journeyHeading} milestones={milestones} />
        <WorldDifferent />
        <NeverForget />
        <Kisses />
        <HundredReasons />
        <FavouritePlace />
        <ImagineForever />
        <OpenWhen />
        <MissYou message={texts.missYouMessage} />
        <SmileMessage />
        <Distance />
        <Promises />
        <Wishlist />
        <LittleReminder message={texts.reminderMessage} />
        <OneWish message={texts.oneWishMessage} />
        <BeyondNewYear />
        <PhotoSurprise onReveal={() => setOverlay("reveal")} />
        <LoveLetter />
        <BehindDoors />
        <FinalClosing />
      </main>
      <Footer texts={texts} />

      {overlay === "celebration" ? (
        <Celebration onSurprise={() => setOverlay("reveal")} onClose={() => setOverlay(null)} />
      ) : null}
      {overlay === "reveal" ? <PhotoReveal onClose={() => setOverlay(null)} onLetter={goToLetter} /> : null}
    </>
  );
}
