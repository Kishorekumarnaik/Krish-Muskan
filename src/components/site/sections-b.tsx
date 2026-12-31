import { IMAGES } from "@/lib/assets";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { HUNDRED_REASONS, OPEN_WHEN, SCENES } from "@/lib/love";
import { Envelope, Eyebrow, Heart, HEART_PATH, Modal, Reveal, scatter } from "./ui";

/* ------------------------------------------------------------------ */
/* VIII · A thousand little kisses                                      */
/* ------------------------------------------------------------------ */

function KissMark({ className = "", style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 64 40" className={`kiss ${className}`} style={style} aria-hidden="true">
      <path d="M2 18C10 8 20 2 27 6c3 2 5 3 5 3s2-1 5-3c7-4 17 2 25 12-8 12-18 20-30 20S10 30 2 18z" fill="currentColor" />
      <path d="M2 18c12 2 22 4 30 3 8 1 18-1 30-3" fill="none" stroke="rgba(40,4,14,.6)" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

const KISS_SEEDS = scatter(14, 11);

export function Kisses() {
  const [sent, setSent] = useState<{ id: number; x: number; r: number }[]>([]);
  const [count, setCount] = useState(0);

  const send = () => {
    setCount((c) => c + 1);
    setSent((list) => [...list.slice(-11), { id: Date.now() + Math.random(), x: 12 + Math.random() * 76, r: -28 + Math.random() * 56 }]);
  };

  return (
    <section id="kisses" className="section sec-kisses">
      <div className="kiss-field" aria-hidden="true">
        {KISS_SEEDS.map((k, i) => (
          <KissMark
            key={i}
            className="kiss-float"
            style={{ left: `${k.x}%`, "--dur": `${10 + k.r * 9}s`, "--delay": `${-k.d * 16}s`, "--rot": `${-30 + k.r * 60}deg`, "--size": `${22 + k.d * 26}px` } as CSSProperties}
          />
        ))}
      </div>
      <Reveal variant="zoom" className="kiss-panel glass">
        <Eyebrow>Chapter VIII · A Thousand Little Kisses</Eyebrow>
        <h2 className="h-display">If Every Kiss Could Tell You I Love You...</h2>
        <p className="lead">
          I would give you a thousand little kisses just to remind you how special you are. A kiss on your forehead for your peace, a kiss on your cheek for your smile and a thousand more simply because you&apos;re my favourite person.
        </p>
        <button type="button" className="btn-rose" onClick={send}>Catch A Little Kiss</button>
        <p className="kiss-count" aria-live="polite">
          {count === 0 ? "One tap, one kiss." : `${count} caught · ${Math.max(0, 1000 - count)} still on their way to you`}
        </p>
      </Reveal>
      <div className="kiss-front" aria-hidden="true">
        {sent.map((k) => (
          <KissMark key={k.id} className="kiss-sent" style={{ left: `${k.x}%`, "--rot": `${k.r}deg` } as CSSProperties} />
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* IX · 100 little reasons                                              */
/* ------------------------------------------------------------------ */

const REASON_KEY = "km-reasons-opened";

export function HundredReasons() {
  const [opened, setOpened] = useState<number[]>([]);
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(REASON_KEY);
      const saved: unknown = raw ? JSON.parse(raw) : [];
      if (Array.isArray(saved)) setOpened(saved.filter((n): n is number => Number.isInteger(n) && n >= 0 && n < 100));
    } catch {
      /* private browsing: progress simply isn't remembered */
    }
  }, []);

  const open = (index: number) => {
    setActive(index);
    setOpened((prev) => {
      if (prev.includes(index)) return prev;
      const next = [...prev, index];
      try {
        window.localStorage.setItem(REASON_KEY, JSON.stringify(next));
      } catch {
        /* noop */
      }
      return next;
    });
  };

  const surprise = () => {
    const unopened = HUNDRED_REASONS.map((_, i) => i).filter((i) => !opened.includes(i));
    const pool = unopened.length ? unopened : HUNDRED_REASONS.map((_, i) => i);
    open(pool[Math.floor(Math.random() * pool.length)]);
  };

  return (
    <section id="hundred" className="section sec-hundred">
      <div className="wrap-lg">
        <Reveal className="text-center">
          <Eyebrow>Chapter IX · One Hundred</Eyebrow>
          <h2 className="h-display">100 Little Reasons I Love You</h2>
          <p className="sub">Each seal hides one reason. Open them slowly, one at a time. They are all yours.</p>
          <div className="hundred-bar" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={opened.length} aria-label="Reasons opened">
            <span style={{ width: `${opened.length}%` }} />
          </div>
          <p className="hundred-count">{opened.length === 100 ? "All one hundred opened. I could write a hundred more." : `${opened.length} of 100 opened`}</p>
          <button type="button" className="btn-ghost" onClick={surprise}>Pick One For Me</button>
        </Reveal>
        <Reveal variant="fade" className="hundred-grid">
          {HUNDRED_REASONS.map((_, i) => (
            <button
              key={i}
              type="button"
              className="seal"
              data-open={opened.includes(i) ? "true" : "false"}
              onClick={() => open(i)}
              aria-label={`Open reason number ${i + 1}${opened.includes(i) ? " (already opened)" : ""}`}
            >
              <span>{i + 1}</span>
            </button>
          ))}
        </Reveal>
      </div>

      <Modal open={active !== null} onClose={() => setActive(null)} label="A reason I love you">
        {active !== null ? (
          <article className="paper note" key={active}>
            <p className="paper-kicker">Reason No. {active + 1} of 100</p>
            <p className="note-text">{HUNDRED_REASONS[active]}</p>
            <Heart className="note-heart" />
            <div className="note-actions">
              <button type="button" onClick={() => open((active + 99) % 100)} aria-label="Previous reason">←</button>
              <button type="button" className="note-close" onClick={() => setActive(null)} autoFocus>Close</button>
              <button type="button" onClick={() => open((active + 1) % 100)} aria-label="Next reason">→</button>
            </div>
          </article>
        ) : null}
      </Modal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* X · My favourite place is with you                                   */
/* ------------------------------------------------------------------ */

export function FavouritePlace() {
  return (
    <section id="favourite-place" className="section sec-place">
      <div className="place-bg" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={IMAGES.home} alt="" loading="lazy" decoding="async" />
      </div>
      <Reveal variant="zoom" className="place-card glass">
        <Eyebrow>Chapter X · Home</Eyebrow>
        <h2 className="h-display">My Favourite Place Is With You</h2>
        <p className="lead">
          I don&apos;t need the most luxurious place in the world to feel happy. Sometimes, all I need is to be beside you, hold your hand, listen to you talk about your day and forget everything else for a little while. Because wherever you are, that&apos;s where my heart feels at home.
        </p>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* XI · Imagine our little forever (illustrated scenes)                 */
/* ------------------------------------------------------------------ */

const Art = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 200 130" className="scene-svg" aria-hidden="true" focusable="false">{children}</svg>
);
const H = ({ x, y, s, className }: { x: number; y: number; s: number; className: string }) => (
  <path className={className} d={HEART_PATH} transform={`translate(${x} ${y}) scale(${s})`} />
);

const SCENE_ART: ReactNode[] = [
  // 1 · stars
  <Art key="stars">
    <path className="s-fill" d="M0 104q50-26 100-8t100-10v44H0z" />
    <path className="s-line" d="M0 104q50-26 100-8t100-10" />
    <path className="s-gold" d="M152 22a15 15 0 1 0 14 22 12 12 0 0 1-14-22z" />
    {[[28, 30], [56, 52], [82, 20], [110, 46], [126, 14], [178, 66], [42, 74], [96, 64], [16, 56]].map(([x, y], i) => (
      <circle key={i} className="s-star" cx={x} cy={y} r={i % 3 === 0 ? 1.8 : 1.1} style={{ animationDelay: `${i * 0.37}s` }} />
    ))}
    <path className="s-shoot" d="M24 12l34 16" pathLength={1} />
    <H className="s-rose" x={84} y={77} s={0.5} />
    <H className="s-blush" x={97} y={80} s={0.42} />
  </Art>,
  // 2 · midnight conversations
  <Art key="midnight">
    <path className="s-gold" d="M168 14a13 13 0 1 0 12 19 10 10 0 0 1-12-19z" />
    <circle className="s-star" cx="140" cy="22" r="1.2" />
    <circle className="s-star" cx="20" cy="18" r="1.4" style={{ animationDelay: "1s" }} />
    <path className="s-line s-soft" d="M34 30h70a10 10 0 0 1 10 10v20a10 10 0 0 1-10 10H62L48 83V70H34a10 10 0 0 1-10-10V40a10 10 0 0 1 10-10z" />
    <g className="s-typing">
      <circle cx="54" cy="50" r="2.6" /><circle cx="69" cy="50" r="2.6" /><circle cx="84" cy="50" r="2.6" />
    </g>
    <path className="s-line s-soft" d="M104 78h60a10 10 0 0 1 10 10v16a10 10 0 0 1-10 10h-8v11l-12-11h-40a10 10 0 0 1-10-10V88a10 10 0 0 1 10-10z" />
    <H className="s-rose" x={124} y={86} s={0.85} />
  </Art>,
  // 3 · laughing
  <Art key="laugh">
    <circle className="s-line s-soft" cx="70" cy="72" r="27" />
    <path className="s-line" d="M58 64c2-3 6-3 8 0M74 64c2-3 6-3 8 0" />
    <path className="s-rosefill" d="M56 76h28a14 14 0 0 1-28 0z" />
    <circle className="s-line s-soft" cx="132" cy="72" r="27" />
    <path className="s-line" d="M120 64c2-3 6-3 8 0M136 64c2-3 6-3 8 0" />
    <path className="s-rosefill" d="M118 76h28a14 14 0 0 1-28 0z" />
    <g className="s-spark">
      <path d="M101 20v12M95 26h12" /><path d="M34 28v8M30 32h8" /><path d="M168 26v8M164 30h8" />
    </g>
  </Art>,
  // 4 · a quiet walk
  <Art key="walk">
    <path className="s-dash" d="M10 122C50 104 78 116 108 98s48-22 82-40" />
    <circle className="s-line s-soft" cx="36" cy="46" r="13" />
    <path className="s-line" d="M36 59v38" />
    <circle className="s-line s-soft" cx="170" cy="28" r="9" />
    <path className="s-line" d="M170 37v20" />
    <path className="s-line" d="M134 90V40M126 40h16" />
    <circle className="s-gold s-glow" cx="134" cy="35" r="4" />
    <g className="s-bob">
      <H className="s-rose" x={78} y={86} s={0.6} />
      <H className="s-blush" x={93} y={82} s={0.6} />
    </g>
  </Art>,
  // 5 · celebrating
  <Art key="cheers">
    <g transform="rotate(-14 82 70)">
      <path className="s-rosefill" d="M73.800 44h16.400l-1.300 14a7 7 0 0 1-13.800 0z" />
      <path className="s-line" d="M72 26h20l-3 32a7 7 0 0 1-14 0zM82 65v30M71 97h22" />
    </g>
    <g transform="rotate(14 118 70)">
      <path className="s-rosefill" d="M109.800 44h16.400l-1.300 14a7 7 0 0 1-13.800 0z" />
      <path className="s-line" d="M108 26h20l-3 32a7 7 0 0 1-14 0zM118 65v30M107 97h22" />
    </g>
    <g className="s-spark">
      <path d="M100 6v12M94 12h12" /><path d="M66 12v6M63 15h6" /><path d="M136 10v6M133 13h6" />
    </g>
    <circle className="s-star" cx="100" cy="30" r="1.4" />
    <circle className="s-star" cx="92" cy="40" r="1" style={{ animationDelay: ".6s" }} />
    <circle className="s-star" cx="109" cy="38" r="1" style={{ animationDelay: "1.2s" }} />
  </Art>,
  // 6 · travelling
  <Art key="travel">
    <path className="s-line s-fill" d="M8 116l40-52 26 32 22-24 36 44z" />
    <path className="s-line" d="M41 73l7 7 7-7" />
    <path className="s-dash" d="M30 44C62 12 112 14 148 40" />
    <path className="s-goldline" d="M148 40l30-16-12 30-7-10zM159 44l19-20" />
    <path className="s-line s-rosefill" d="M160 88a10 10 0 0 1 20 0c0 9-10 20-10 20s-10-11-10-20z" />
    <circle className="s-gold" cx="170" cy="88" r="3" />
  </Art>,
  // 7 · ordinary days
  <Art key="ordinary">
    <path className="s-line" d="M26 108h148" />
    <path className="s-line s-soft" d="M50 70h36v24a12 12 0 0 1-12 12H62a12 12 0 0 1-12-12zM86 76h6a8 8 0 0 1 0 16h-6" />
    <path className="s-line s-soft" d="M112 70h36v24a12 12 0 0 1-12 12h-12a12 12 0 0 1-12-12zM112 76h-6a8 8 0 0 0 0 16h6" />
    <path className="s-steam" d="M62 60c-5-7 5-9 0-17M76 60c-5-7 5-9 0-17" />
    <path className="s-steam" d="M124 60c-5-7 5-9 0-17M138 60c-5-7 5-9 0-17" style={{ animationDelay: "1.1s" }} />
    <H className="s-rose" x={90} y={16} s={0.8} />
  </Art>,
  // 8 · growing older
  <Art key="older">
    <path className="s-line" d="M20 116h160" />
    <circle className="s-line s-soft" cx="100" cy="46" r="34" />
    <path className="s-line" d="M100 116V66M100 92l-18-16M100 82l20-18M100 70l-10-14" />
    <H className="s-rose" x={74} y={26} s={0.6} />
    <H className="s-blush" x={103} y={18} s={0.5} />
    <H className="s-gold" x={116} y={42} s={0.45} />
    <H className="s-rose" x={86} y={50} s={0.4} />
    <g className="s-fall"><H className="s-blush" x={146} y={58} s={0.4} /></g>
    <path className="s-goldline" d="M42 102c-3-5-6-7-9-7a6 6 0 0 0 0 12c3 0 6-2 9-5zm0 0c3 5 6 7 9 7a6 6 0 0 0 0-12c-3 0-6 2-9 5z" />
  </Art>,
];

export function ImagineForever() {
  return (
    <section id="imagine" className="section sec-imagine">
      <div className="wrap-xl">
        <Reveal className="text-center">
          <Eyebrow>Chapter XI · Imagine Our Little Forever</Eyebrow>
          <h2 className="h-display">I Don&apos;t Just Dream About Beautiful Moments. I Dream About Having Them With You.</h2>
        </Reveal>
        <ol className="scene-reel">
          {SCENES.map((caption, i) => (
            <Reveal as="li" key={caption} delay={(i % 4) * 110} className="scene">
              <div className="scene-art">{SCENE_ART[i]}</div>
              <p className="scene-no">Scene {String(i + 1).padStart(2, "0")}</p>
              <p className="scene-caption">{caption}</p>
            </Reveal>
          ))}
        </ol>
        <p className="reel-hint" aria-hidden="true">Swipe through our scenes →</p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* XII · Open when...                                                   */
/* ------------------------------------------------------------------ */

export function OpenWhen() {
  const [opening, setOpening] = useState<number | null>(null);
  const [active, setActive] = useState<number | null>(null);
  const [read, setRead] = useState<number[]>([]);
  const timer = useRef<number | null>(null);

  useEffect(() => () => {
    if (timer.current) window.clearTimeout(timer.current);
  }, []);

  const open = (index: number) => {
    if (opening !== null) return;
    setOpening(index);
    timer.current = window.setTimeout(() => {
      setActive(index);
      setRead((list) => (list.includes(index) ? list : [...list, index]));
    }, 1150);
  };

  const close = () => {
    setActive(null);
    setOpening(null);
  };

  return (
    <section id="open-when" className="section sec-openwhen">
      <div className="wrap-xl">
        <Reveal className="text-center">
          <Eyebrow>Chapter XII · Five Letters For Five Moments</Eyebrow>
          <h2 className="h-display">Open When...</h2>
          <p className="sub">Keep these for the days you need them. Each one opens whenever you do.</p>
        </Reveal>
        <div className="ow-grid">
          {OPEN_WHEN.map((letter, i) => (
            <Reveal key={letter.title} delay={i * 100} className="ow-item">
              <button type="button" className="ow-btn" onClick={() => open(i)} aria-label={letter.title}>
                <Envelope open={opening === i} size="md" />
                <span className="ow-label">
                  <em>Open when</em>
                  {letter.short}
                </span>
                <span className="ow-state">{read.includes(i) ? "Read · open again" : "Tap to open"}</span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <Modal open={active !== null} onClose={close} label={active !== null ? OPEN_WHEN[active].title : "A letter"}>
        {active !== null ? (
          <article className="paper">
            <p className="paper-kicker">{OPEN_WHEN[active].title}</p>
            {OPEN_WHEN[active].paragraphs.map((text, i) => (
              <p key={i} className="paper-p" style={{ animationDelay: `${0.25 + i * 0.35}s` }}>{text}</p>
            ))}
            <p className="paper-signature" style={{ animationDelay: `${0.4 + OPEN_WHEN[active].paragraphs.length * 0.35}s` }}>Krish</p>
            <button type="button" className="paper-close" onClick={close} autoFocus>Fold The Letter</button>
          </article>
        ) : null}
      </Modal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* XIII · When I miss you                                               */
/* ------------------------------------------------------------------ */

export function MissYou({ message }: { message: string }) {
  const [shown, setShown] = useState(false);
  return (
    <section id="miss-you" className="section sec-miss">
      <div className="wrap-md text-center">
        <Reveal>
          <Eyebrow>Chapter XIII · Across The Distance</Eyebrow>
          <h2 className="h-display">When I Miss You...</h2>
        </Reveal>
        <Reveal delay={150}>
          <button type="button" className="pulse-btn" data-on={shown ? "true" : "false"} onClick={() => setShown(true)} aria-expanded={shown}>
            <span className="pulse-ring" aria-hidden="true" />
            <span className="pulse-ring" aria-hidden="true" />
            <Heart />
            <span className="pulse-label">Tap Here When I Miss You</span>
          </button>
        </Reveal>
        <div className="miss-reveal" data-on={shown ? "true" : "false"} aria-live="polite">
          {shown ? <p className="quote-lg">{message}</p> : null}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* XIV · A message for your smile                                       */
/* ------------------------------------------------------------------ */

export function SmileMessage() {
  return (
    <section id="smile" className="section sec-smile">
      <div className="wrap-md text-center">
        <Reveal><Eyebrow>Chapter XIV · A Message For Your Smile</Eyebrow></Reveal>
        <Reveal className="smile-wrap">
          <svg viewBox="0 0 300 96" className="smile-arc" aria-hidden="true">
            <circle cx="96" cy="16" r="5" />
            <circle cx="204" cy="16" r="5" />
            <path d="M30 34Q150 128 270 34" pathLength={1} />
          </svg>
        </Reveal>
        <Reveal variant="blur" delay={150}>
          <h2 className="h-display gold-text">Promise Me You&apos;ll Keep Smiling.</h2>
        </Reveal>
        <Reveal delay={300}>
          <p className="lead">
            Never let the difficult days make you forget how beautiful your smile is. You deserve happiness that feels genuine, love that feels safe and a life filled with moments that make your heart smile. And whenever you forget how special you are, let me remind you.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* XV · You and me against the distance                                 */
/* ------------------------------------------------------------------ */

export function Distance() {
  return (
    <section id="distance" className="section sec-distance">
      <div className="wrap-lg text-center">
        <Reveal>
          <Eyebrow>Chapter XV · Whatever Comes Between</Eyebrow>
          <h2 className="h-display">You And Me Against The Distance</h2>
        </Reveal>
        <Reveal variant="fade" delay={150}>
          <svg viewBox="0 0 600 230" className="dist-svg" aria-hidden="true">
            <defs>
              <path id="dist-arc" d="M60 170Q300 -50 540 170" />
            </defs>
            <use href="#dist-arc" className="dist-line" />
            <circle cx="60" cy="170" r="15" className="dist-ping" />
            <circle cx="540" cy="170" r="15" className="dist-ping" style={{ animationDelay: "1.2s" }} />
            <circle cx="60" cy="170" r="6" className="dist-dot" />
            <circle cx="540" cy="170" r="6" className="dist-dot" />
            <path d={HEART_PATH} className="dist-heart" transform="translate(-12 -12)">
              <animateMotion dur="8s" repeatCount="indefinite" keyPoints="0;1;0" keyTimes="0;0.5;1" calcMode="linear">
                <mpath href="#dist-arc" />
              </animateMotion>
            </path>
            <text x="60" y="208" textAnchor="middle" className="dist-label">Me</text>
            <text x="540" y="208" textAnchor="middle" className="dist-label">You</text>
          </svg>
        </Reveal>
        <Reveal delay={250}>
          <p className="lead">
            Distance, busy days and difficult moments may sometimes come between us, but they will never change how much you mean to me. I want us to keep choosing each other, understanding each other and finding our way through everything together.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
