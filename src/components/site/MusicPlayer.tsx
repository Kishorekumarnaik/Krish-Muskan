import { useEffect, useState, type CSSProperties } from "react";
import { useExperience } from "./experience";
import { withHearts } from "./ui";

const formatTime = (seconds: number) => {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
};

function Equalizer({ bars, on }: { bars: number; on: boolean }) {
  return (
    <span className="eq" data-on={on ? "true" : "false"} aria-hidden="true">
      {Array.from({ length: bars }, (_, i) => (
        <i
          key={i}
          style={{
            animationName: `eq-${i % 3}`,
            animationDuration: `${0.72 + ((i * 37) % 9) / 10}s`,
            animationDelay: `${-((i * 53) % 10) / 10}s`,
          }}
        />
      ))}
    </span>
  );
}

const PlayIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.500v13l11-6.500-11-6.500z" fill="currentColor" /></svg>
);
const PauseIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.500 5h3.200v14H7.500zM13.300 5h3.200v14h-3.200z" fill="currentColor" /></svg>
);
const NoteIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.400" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 17.500V6l10-2v11.500" />
    <ellipse cx="6.500" cy="17.500" rx="2.500" ry="2" />
    <ellipse cx="16.500" cy="15.500" rx="2.500" ry="2" />
  </svg>
);

/** Floating music player with a mini state and an expanded state. */
export default function MusicPlayer() {
  const { music, audioRef, playing, toggle, opened, musicError, view } = useExperience();
  const [expanded, setExpanded] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const onTime = () => setTime(audio.currentTime);
    const onDuration = () => setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("durationchange", onDuration);
    audio.addEventListener("loadedmetadata", onDuration);
    onDuration();
    return () => {
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("durationchange", onDuration);
      audio.removeEventListener("loadedmetadata", onDuration);
    };
  }, [audioRef, music.url]);

  // Lock-screen / notification controls on phones.
  useEffect(() => {
    if (!music.url || typeof navigator === "undefined" || !("mediaSession" in navigator)) return;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: music.title.replace(/\s*❤️?\s*$/u, ""),
        artist: music.artist || "Krish × Muskan",
        album: "New Year 2027",
      });
    } catch {
      /* not supported */
    }
  }, [music]);

  const visible = view !== "setup" && (opened || view === "private");
  if (!visible) return null;

  const hasSong = Boolean(music.url) && !musicError;
  const progress = duration > 0 ? Math.min(100, (time / duration) * 100) : 0;

  const seek = (value: number) => {
    const audio = audioRef.current;
    if (!audio || !duration) return;
    audio.currentTime = value;
    setTime(value);
  };

  if (!expanded) {
    return (
      <div className="player player-mini glass" data-playing={playing ? "true" : "false"}>
        <button type="button" className="player-mini-open" onClick={() => setExpanded(true)} aria-label="Open the music player" aria-expanded="false">
          {playing ? <Equalizer bars={4} on /> : <NoteIcon />}
        </button>
        <button
          type="button"
          className="player-mini-toggle"
          onClick={toggle}
          disabled={!hasSong}
          aria-label={playing ? "Pause the music" : "Play the music"}
        >
          {playing ? <PauseIcon /> : <PlayIcon />}
        </button>
      </div>
    );
  }

  return (
    <div className="player player-card glass" role="region" aria-label="Music player" data-playing={playing ? "true" : "false"}>
      <div className="player-head">
        <div className="player-disc" aria-hidden="true">
          <NoteIcon />
        </div>
        <div className="player-meta">
          <p className="player-kicker">Now playing</p>
          <p className="player-title">{withHearts(music.title)}</p>
          {music.artist ? <p className="player-artist">{music.artist}</p> : null}
        </div>
        <button type="button" className="player-close" onClick={() => setExpanded(false)} aria-label="Minimise the music player" aria-expanded="true">
          <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.600" strokeLinecap="round"><path d="M6 9.500l6 6 6-6" /></svg>
        </button>
      </div>

      <Equalizer bars={30} on={playing} />

      {hasSong ? (
        <>
          <input
            type="range"
            className="player-seek"
            min={0}
            max={duration || 0}
            step={0.1}
            value={Math.min(time, duration || 0)}
            onChange={(event) => seek(Number(event.target.value))}
            disabled={!duration}
            aria-label="Song position"
            style={{ "--fill": `${progress}%` } as CSSProperties}
          />
          <div className="player-row">
            <span>{formatTime(time)}</span>
            <button type="button" className="player-play" onClick={toggle} aria-label={playing ? "Pause the music" : "Play the music"}>
              {playing ? <PauseIcon /> : <PlayIcon />}
            </button>
            <span>{formatTime(duration)}</span>
          </div>
        </>
      ) : (
        <p className="player-empty">
          {musicError ? "Our song couldn't be loaded just now. Please check the connection and try again." : "Our song will be added here soon."}
        </p>
      )}
    </div>
  );
}
