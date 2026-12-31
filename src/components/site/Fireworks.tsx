import { useEffect, useRef } from "react";

const COLORS = ["#f6e7c1", "#ecd9ad", "#d9b877", "#f3cdd5", "#e6a3b3", "#c2607a", "#fffaf2"];

type Rocket = { x: number; y: number; vx: number; vy: number; targetY: number; color: string };
type Spark = { x: number; y: number; vx: number; vy: number; life: number; max: number; color: string; size: number };

/** Champagne-gold and rose fireworks for the midnight moment. Fills its positioned parent. */
export default function Fireworks({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
    };
    resize();
    window.addEventListener("resize", resize);

    const rand = (a: number, b: number) => a + Math.random() * (b - a);
    const rockets: Rocket[] = [];
    const sparks: Spark[] = [];

    const launch = () => {
      const targetY = rand(0.12, 0.46) * h;
      const flight = rand(0.85, 1.25);
      rockets.push({
        x: rand(0.12, 0.88) * w,
        y: h + 8,
        vx: rand(-28, 28),
        vy: -(h + 8 - targetY) / flight,
        targetY,
        color: COLORS[Math.floor(rand(0, COLORS.length))],
      });
    };

    const burst = (x: number, y: number, color: string) => {
      const count = w < 640 ? 44 : 78;
      const ring = Math.random() < 0.35;
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + rand(-0.06, 0.06);
        const speed = ring ? rand(150, 172) : rand(36, 215);
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          max: rand(1.1, 2),
          color: Math.random() < 0.22 ? "#fffaf2" : color,
          size: rand(0.9, 2.2),
        });
      }
    };

    let last = performance.now();
    let nextLaunch = 0.2;
    let frame = 0;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      nextLaunch -= dt;
      if (nextLaunch <= 0) {
        launch();
        if (Math.random() < 0.35) launch();
        nextLaunch = rand(0.45, 1.15);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Fade the previous frame to leave soft trails on a transparent canvas.
      ctx.globalCompositeOperation = "destination-out";
      ctx.globalAlpha = 1;
      ctx.fillStyle = "rgba(0,0,0,0.2)";
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        const fromX = r.x;
        const fromY = r.y;
        r.x += r.vx * dt;
        r.y += r.vy * dt;
        // One continuous streak (not separate dots), whatever the frame rate.
        ctx.globalAlpha = 0.9;
        ctx.strokeStyle = "#fff4d6";
        ctx.lineWidth = 2.2;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(fromX, fromY);
        ctx.lineTo(r.x, r.y);
        ctx.stroke();
        if (r.y <= r.targetY) {
          burst(r.x, r.y, r.color);
          rockets.splice(i, 1);
        }
      }

      const drag = Math.pow(0.4, dt);
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.life += dt;
        if (s.life >= s.max) {
          sparks.splice(i, 1);
          continue;
        }
        s.vx *= drag;
        s.vy = s.vy * drag + 70 * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        const t = 1 - s.life / s.max;
        ctx.globalAlpha = t * t;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * (0.6 + 0.4 * t), 0, 6.2832);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
      frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} className={`fireworks ${className}`} aria-hidden="true" />;
}
