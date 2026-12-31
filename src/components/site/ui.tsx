import {
  Fragment,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type HTMLAttributes,
  type ReactNode,
  type RefObject,
} from "react";
import type { IconName } from "@/lib/love";

export const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX", "XXI", "XXII", "XXIII", "XXIV"];

export const HEART_PATH =
  "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z";

/* ------------------------------- hearts ------------------------------- */

export function Heart({ className = "", style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 24 24" className={`heart-glyph ${className}`} style={style} aria-hidden="true" focusable="false">
      <path d={HEART_PATH} fill="currentColor" />
    </svg>
  );
}

/** Renders text, drawing every ❤️ as a crisp vector heart so it looks identical on every phone. */
export function withHearts(text: string): ReactNode {
  const parts = text.split(/❤️|❤/g);
  if (parts.length === 1) return text;
  return parts.map((part, i) => (
    <Fragment key={i}>
      {part}
      {i < parts.length - 1 ? <Heart /> : null}
    </Fragment>
  ));
}

/* --------------------------- scroll animations --------------------------- */

type RevealProps = {
  children?: ReactNode;
  as?: "div" | "li" | "p" | "span";
  variant?: "up" | "blur" | "left" | "right" | "zoom" | "fade";
  delay?: number;
  className?: string;
} & Omit<HTMLAttributes<HTMLElement>, "children" | "className">;

/** Fades/glides its content in the first time it scrolls into view. */
export function Reveal({ children, as = "div", variant = "up", delay = 0, className, style, ...rest }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let timer: number | undefined;
    const show = () => {
      setShown(true);
      timer = window.setTimeout(() => setSettled(true), delay + 1300);
    };
    if (typeof IntersectionObserver === "undefined") {
      show();
      return () => window.clearTimeout(timer);
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          show();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, [delay]);

  const Tag = as as ElementType;
  return (
    <Tag
      ref={ref}
      data-reveal={variant}
      data-shown={shown ? "true" : "false"}
      className={className}
      style={delay && !settled ? { ...style, transitionDelay: `${delay}ms` } : style}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Reports how far an element has travelled through the viewport (0 → 1). */
export function useScrollProgress(
  ref: RefObject<HTMLElement | null>,
  onProgress: (progress: number) => void,
  range: { start: number; end: number } = { start: 0.85, end: 0.4 },
) {
  const callback = useRef(onProgress);
  useEffect(() => {
    callback.current = onProgress;
  });
  const { start, end } = range;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      callback.current(1);
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const from = vh * start;
      const to = vh * end;
      const distance = rect.height + (from - to);
      callback.current(Math.min(1, Math.max(0, (from - rect.top) / distance)));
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
  }, [ref, start, end]);
}

let scrollLocks = 0;

export function useScrollLock(active: boolean) {
  useEffect(() => {
    if (!active) return;
    scrollLocks += 1;
    document.documentElement.style.overflow = "hidden";
    return () => {
      scrollLocks = Math.max(0, scrollLocks - 1);
      if (scrollLocks === 0) document.documentElement.style.overflow = "";
    };
  }, [active]);
}

/** Deterministic pseudo-random scatter (same on server and browser, so no hydration flicker). */
export function scatter(count: number, seed = 1) {
  let s = (seed * 9301 + 49297) % 233280;
  const next = () => {
    s = (s * 9301 + 49297) % 233280;
    return Math.round((s / 233280) * 1000) / 1000;
  };
  return Array.from({ length: count }, () => ({ x: next() * 100, y: next() * 100, r: next(), d: next() }));
}

/* ------------------------------ typography ------------------------------ */

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`eyebrow ${className}`}>
      <span className="eyebrow-rule" aria-hidden="true" />
      <span>{children}</span>
      <span className="eyebrow-rule" aria-hidden="true" />
    </p>
  );
}

/* --------------------------------- icons --------------------------------- */

const ICONS: Record<IconName, ReactNode> = {
  smile: (<><circle cx="12" cy="12" r="9" /><path d="M8.5 14.2c.9 1.3 2.1 2 3.5 2s2.6-.7 3.5-2" /><path d="M9 9.6v.7M15 9.6v.7" /></>),
  sun: (<><circle cx="12" cy="12" r="4" /><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7" /></>),
  heart: <path d="M12 20s-7-4.3-7-9.6A4 4 0 0 1 12 8a4 4 0 0 1 7 2.4C19 15.7 12 20 12 20z" />,
  hourglass: <path d="M7 3.5h10M7 20.5h10M8 3.5c0 4 4 5.5 4 8.5s-4 4.5-4 8.5M16 3.5c0 4-4 5.5-4 8.5s4 4.5 4 8.5" />,
  sparkle: (<><path d="M12 3.5l1.9 5.6 5.6 1.9-5.6 1.9L12 18.5l-1.9-5.6L4.5 11l5.6-1.9L12 3.5z" /><path d="M18.7 16.6v3M17.2 18.1h3" /></>),
  eye: (<><path d="M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12z" /><circle cx="12" cy="12" r="2.8" /></>),
  voice: <path d="M4 10v4M8 7v10M12 4v16M16 8v8M20 10.5v3" />,
  laugh: (<><circle cx="12" cy="12" r="9" /><path d="M7.8 13h8.4a4.2 4.2 0 0 1-8.4 0z" /><path d="M8.2 9.8c.5-.7 1.3-.7 1.8 0M14 9.8c.5-.7 1.3-.7 1.8 0" /></>),
  wink: (<><circle cx="12" cy="12" r="9" /><path d="M8.5 14.5c1 1.2 2.1 1.7 3.5 1.7s2.5-.5 3.5-1.7" /><path d="M8.6 10h1.3M14 10.2c.5-.6 1.4-.6 1.9 0" /></>),
  care: (<><path d="M12 11.4s-3.2-1.9-3.2-4.2a1.9 1.9 0 0 1 3.2-1.3 1.9 1.9 0 0 1 3.2 1.3c0 2.300-3.2 4.2-3.2 4.2z" /><path d="M3.5 14c2.4 0 3.9.7 5.100 1.800h3.700c1 0 1.600.700 1.600 1.500s-.7 1.500-1.600 1.500H9" /><path d="M13.800 17.300l4.400-2.300c.900-.5 1.900-.1 2.200.7.300.700 0 1.500-.700 1.900l-6.200 3.200c-.900.400-1.800.5-2.800.300L3.500 19.600" /></>),
  flower: (<><circle cx="12" cy="12" r="2.2" /><path d="M12 9.800c-1.600-2-1.600-4.600 0-6.300 1.600 1.700 1.600 4.300 0 6.300zM12 14.200c1.600 2 1.600 4.600 0 6.300-1.600-1.700-1.600-4.300 0-6.300zM9.800 12c-2 1.600-4.600 1.600-6.300 0 1.700-1.600 4.300-1.600 6.300 0zM14.200 12c2-1.600 4.600-1.600 6.300 0-1.700 1.600-4.300 1.600-6.300 0z" /></>),
  wand: <path d="M5 19L14.600 9.400M14 5.500l.9 2.600 2.600.9-2.600.9L14 12.500l-.9-2.600-2.600-.9 2.600-.9.9-2.600zM19.300 3.500v3M17.800 5h3M19.500 13.200v2.400M18.300 14.400h2.400" />,
  home: (<><path d="M3.500 11.500L12 4l8.500 7.500M5.800 9.800V20h12.400V9.800" /><path d="M12 17.200s-2.600-1.600-2.600-3.500a1.500 1.500 0 0 1 2.600-1 1.500 1.500 0 0 1 2.600 1c0 1.900-2.600 3.500-2.600 3.500z" /></>),
  infinity: <path d="M12 12c-1.700-2.600-3.300-4-5.200-4a4 4 0 0 0 0 8c1.900 0 3.500-1.400 5.200-4zm0 0c1.700 2.600 3.300 4 5.200 4a4 4 0 0 0 0-8c-1.900 0-3.500 1.400-5.200 4z" />,
};

export function Icon({ name, className = "" }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`line-icon ${className}`} fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {ICONS[name]}
    </svg>
  );
}

/* --------------------------------- modal --------------------------------- */

export function Modal({ open, onClose, label, children }: { open: boolean; onClose: () => void; label: string; children: ReactNode }) {
  useScrollLock(open);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="modal-veil" role="dialog" aria-modal="true" aria-label={label} onClick={onClose}>
      <div className="modal-body" onClick={(event) => event.stopPropagation()}>
        {children}
      </div>
    </div>
  );
}

/* -------------------------------- envelope -------------------------------- */

export function Envelope({ open = false, size = "md", className = "" }: { open?: boolean; size?: "sm" | "md" | "lg" | "xl"; className?: string }) {
  return (
    <div className={`env env-${size} ${className}`} data-open={open ? "true" : "false"} aria-hidden="true">
      <div className="env-back" />
      <div className="env-sheet">
        <i /><i /><i />
        <Heart />
      </div>
      <div className="env-front">
        <svg viewBox="0 0 300 200" preserveAspectRatio="none">
          <path d="M0 0 L150 112 L300 0" />
          <path d="M0 200 L118 88 M300 200 L182 88" />
        </svg>
      </div>
      <div className="env-flap" />
      <div className="env-seal">
        <Heart />
      </div>
    </div>
  );
}

/* -------------------------------- gold lock -------------------------------- */

export function GoldLock({ open = false, className = "" }: { open?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 120 150" className={`lock ${className}`} data-open={open ? "true" : "false"} role="img" aria-label={open ? "Unlocked" : "Locked until midnight"}>
      <defs>
        <linearGradient id="lock-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6e7c1" />
          <stop offset="0.45" stopColor="#d9b877" />
          <stop offset="1" stopColor="#8a6a2f" />
        </linearGradient>
      </defs>
      <path className="lock-shackle" d="M35 72V46a25 25 0 0 1 50 0v26" fill="none" stroke="url(#lock-gold)" strokeWidth="10" strokeLinecap="round" />
      <rect x="16" y="66" width="88" height="72" rx="16" fill="url(#lock-gold)" />
      <rect x="22" y="72" width="76" height="60" rx="11" fill="none" stroke="rgba(255,255,255,.4)" strokeWidth="1" />
      <circle cx="60" cy="96" r="9" fill="#2a0912" />
      <path d="M55.5 100 53 118h14l-2.500-18z" fill="#2a0912" />
    </svg>
  );
}

/* ------------------------------- heart burst ------------------------------- */

export function HeartBurst({ count = 22 }: { count?: number }) {
  const [items] = useState(() =>
    Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      drift: -70 + Math.random() * 140,
      size: 12 + Math.random() * 22,
      delay: Math.random() * 1.800,
      duration: 3.400 + Math.random() * 2.600,
      tone: i % 3,
    })),
  );
  return (
    <div className="burst" aria-hidden="true">
      {items.map((h) => (
        <Heart
          key={h.id}
          className={`burst-heart tone-${h.tone}`}
          style={{
            left: `${h.x}%`,
            width: h.size,
            height: h.size,
            animationDelay: `${h.delay}s`,
            animationDuration: `${h.duration}s`,
            ["--drift" as string]: `${h.drift}px`,
          }}
        />
      ))}
    </div>
  );
}
