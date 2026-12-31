import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
import { checkHostClock, now } from "@/lib/clock";

export type MusicInfo = { url: string | null; title: string; artist: string; fallback?: () => string };

/** The three screens inside the one file: the love story, the private room (#private) and the photo tool (#setup). */
export type View = "story" | "private" | "setup";

type ExperienceValue = {
  /** True once the clock has passed midnight IST on 1 January 2027. */
  unlocked: boolean;
  unlockAt: number;
  getNow: () => number;
  view: View;
  goTo: (view: View) => void;
  opened: boolean;
  setOpened: (value: boolean) => void;
  festive: boolean;
  setFestive: (value: boolean) => void;
  music: MusicInfo;
  audioRef: RefObject<HTMLAudioElement | null>;
  playing: boolean;
  musicError: boolean;
  play: (fadeIn?: boolean) => void;
  pause: () => void;
  toggle: () => void;
};

const ExperienceContext = createContext<ExperienceValue | null>(null);

export function useExperience(): ExperienceValue {
  const value = useContext(ExperienceContext);
  if (!value) throw new Error("useExperience must be used inside <ExperienceProvider>");
  return value;
}

function readView(): View {
  const hash = window.location.hash.replace(/^#\/?/, "");
  return hash === "private" || hash === "setup" ? hash : "story";
}

type ProviderProps = { children: ReactNode; music: MusicInfo; unlockAt: number };

export function ExperienceProvider({ children, music, unlockAt }: ProviderProps) {
  const [unlocked, setUnlocked] = useState(() => now() >= unlockAt);
  const [view, setView] = useState<View>(readView);
  const [opened, setOpened] = useState(false);
  const [festive, setFestive] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRef = useRef<number | null>(null);
  const wantPlay = useRef(false);
  const fallbackTried = useRef(false);
  const [songSrc, setSongSrc] = useState(music.url);
  const [playing, setPlaying] = useState(false);
  const [musicError, setMusicError] = useState(false);

  /* ------------------------------- midnight ------------------------------- */

  // Watches for midnight on an already-open page, so everything unlocks without a refresh.
  useEffect(() => {
    if (unlocked) return;
    const check = () => {
      if (now() >= unlockAt) setUnlocked(true);
    };
    const recheck = () => {
      check();
      void checkHostClock().then(check);
    };
    const onVisible = () => {
      if (document.visibilityState === "visible") recheck();
    };
    recheck();
    const fast = window.setInterval(check, 250);
    const slow = window.setInterval(recheck, 5 * 60_000);
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("pageshow", onVisible);
    return () => {
      window.clearInterval(fast);
      window.clearInterval(slow);
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("pageshow", onVisible);
    };
  }, [unlocked, unlockAt]);

  /* -------------------------------- screens -------------------------------- */

  useEffect(() => {
    const sync = () => setView(readView());
    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("popstate", sync);
    };
  }, []);

  const goTo = useCallback((next: View) => {
    if (next === "story") {
      try {
        window.history.pushState(null, "", window.location.pathname + window.location.search);
      } catch {
        window.location.hash = "";
      }
    } else {
      window.location.hash = next;
    }
    setView(next);
  }, []);

  // Coming back from the private room returns her to its door; every other change starts at the top.
  const lastView = useRef(view);
  useLayoutEffect(() => {
    const previous = lastView.current;
    if (previous === view) return;
    lastView.current = view;
    const door = view === "story" && previous === "private" ? document.getElementById("just-us") : null;
    if (door) door.scrollIntoView({ behavior: "instant", block: "start" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [view]);

  /* --------------------------------- music --------------------------------- */

  const play = useCallback((fadeIn = false) => {
    const audio = audioRef.current;
    if (!audio) return;
    wantPlay.current = true;
    if (fadeRef.current) {
      window.clearInterval(fadeRef.current);
      fadeRef.current = null;
    }
    try {
      audio.volume = fadeIn ? 0 : 1; // ignored on iPhone, where volume is hardware-only
    } catch {
      /* noop */
    }
    // Must be called synchronously inside the tap/click handler (autoplay rules).
    const attempt = audio.play();
    if (fadeIn) {
      let volume = 0;
      fadeRef.current = window.setInterval(() => {
        volume = Math.min(1, volume + 0.04);
        try {
          audio.volume = volume;
        } catch {
          /* noop */
        }
        if (volume >= 1 && fadeRef.current) {
          window.clearInterval(fadeRef.current);
          fadeRef.current = null;
        }
      }, 110);
    }
    if (attempt && typeof attempt.catch === "function") {
      attempt.catch(() => {
        try {
          audio.volume = 1;
        } catch {
          /* noop */
        }
      });
    }
  }, []);

  const pause = useCallback(() => {
    wantPlay.current = false;
    audioRef.current?.pause();
  }, []);

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) play(false);
    else {
      wantPlay.current = false;
      audio.pause();
    }
  }, [play]);

  const value = useMemo<ExperienceValue>(
    () => ({
      unlocked, unlockAt, getNow: now, view, goTo,
      opened, setOpened, festive, setFestive,
      music, audioRef, playing, musicError, play, pause, toggle,
    }),
    [unlocked, unlockAt, view, goTo, opened, festive, music, playing, musicError, play, pause, toggle],
  );

  return (
    <ExperienceContext.Provider value={value}>
      {children}
      {songSrc ? (
        <audio
          ref={audioRef}
          src={songSrc}
          loop
          preload="auto"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onCanPlay={() => setMusicError(false)}
          onError={() => {
            // Safety net: if this browser cannot play the song from memory, hand it over in the other form once.
            if (music.fallback && !fallbackTried.current) {
              fallbackTried.current = true;
              setSongSrc(music.fallback());
              if (wantPlay.current) window.setTimeout(() => play(false), 150);
              return;
            }
            setMusicError(true);
            setPlaying(false);
          }}
        />
      ) : null}
    </ExperienceContext.Provider>
  );
}

/* ------------------------------ countdown ------------------------------ */

export type CountdownParts = { d: number; h: number; m: number; s: number; total: number };

/** Live countdown to the unlock moment. `null` only for the first instant after loading. */
export function useCountdown(): CountdownParts | null {
  const { unlockAt, getNow, unlocked } = useExperience();
  const [parts, setParts] = useState<CountdownParts | null>(null);

  useEffect(() => {
    let last = -1;
    const tick = () => {
      const total = unlocked ? 0 : Math.max(0, Math.ceil((unlockAt - getNow()) / 1000));
      if (total === last) return;
      last = total;
      setParts({
        d: Math.floor(total / 86400),
        h: Math.floor((total % 86400) / 3600),
        m: Math.floor((total % 3600) / 60),
        s: total % 60,
        total,
      });
    };
    tick();
    const id = window.setInterval(tick, 200);
    return () => window.clearInterval(id);
  }, [unlockAt, getNow, unlocked]);

  return parts;
}
