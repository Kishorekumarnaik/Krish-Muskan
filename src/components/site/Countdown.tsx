import { useCountdown, useExperience } from "./experience";

const pad = (value: number) => String(value).padStart(2, "0");

/** Days / hours / minutes / seconds until 12:00 AM IST on 1 January 2027 (server-synchronised). */
export function CountdownTiles({ compact = false }: { compact?: boolean }) {
  const parts = useCountdown();
  const items: [string, number | null][] = [
    ["Days", parts ? parts.d : null],
    ["Hours", parts ? parts.h : null],
    ["Minutes", parts ? parts.m : null],
    ["Seconds", parts ? parts.s : null],
  ];
  const spoken = parts
    ? `${parts.d} days, ${parts.h} hours and ${parts.m} minutes until midnight on 1 January 2027, India time`
    : "Countdown to midnight on 1 January 2027, India time";

  return (
    <div className={`cd ${compact ? "cd-compact" : ""}`} role="timer" aria-label={spoken}>
      {items.map(([label, value]) => (
        <div key={label} className="cd-tile" aria-hidden="true">
          <span key={value ?? "x"} className="cd-num">
            {value === null ? "––" : pad(value)}
          </span>
          <span className="cd-label">{label}</span>
        </div>
      ))}
    </div>
  );
}

/** Tiny always-visible countdown for the header. */
export function HeaderCountdown() {
  const { unlocked } = useExperience();
  const parts = useCountdown();
  if (unlocked) return <span className="chip chip-gold">Happy New Year 2027</span>;
  if (!parts) return <span className="chip" aria-hidden="true">2027 in ––</span>;
  return (
    <span className="chip" role="timer" aria-label="Time until 2027 in India">
      <span className="chip-dim">2027 in</span> {parts.d}d {pad(parts.h)}h {pad(parts.m)}m <span className="chip-sec">{pad(parts.s)}s</span>
    </span>
  );
}
