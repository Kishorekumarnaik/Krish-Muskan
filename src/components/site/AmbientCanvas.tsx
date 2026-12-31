import { useEffect, useRef } from "react";
import { useExperience } from "./experience";
import { HEART_PATH } from "./ui";

type Particle = {
  kind: 0 | 1 | 2; // 0 gold mote, 1 rose petal, 2 heart
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vr: number;
  phase: number;
  sway: number;
  alpha: number;
  sprite: number;
};

function makeSprite(size: number, draw: (c: CanvasRenderingContext2D) => void): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const c = canvas.getContext("2d");
  if (c) draw(c);
  return canvas;
}

/**
 * One lightweight full-screen canvas for the whole site: golden dust from the first
 * moment, then falling rose petals and rising hearts once the surprise is opened.
 */
export default function AmbientCanvas() {
  const { opened, festive, view } = useExperience();
  const ref = useRef<HTMLCanvasElement | null>(null);
  const mode = useRef({ opened, festive, forced: view === "private" });

  useEffect(() => {
    mode.current.opened = opened;
    mode.current.festive = festive;
    // In the private room the petals fall straight away.
    mode.current.forced = view === "private";
  }, [opened, festive, view]);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    };
    resize();
    window.addEventListener("resize", resize);

    const petals = [
      ["#9b2142", "#4a0e1e"],
      ["#c2607a", "#7a1c38"],
      ["#e6a3b3", "#b85874"],
    ].map(([a, b]) =>
      makeSprite(48, (c) => {
        c.translate(24, 24);
        const g = c.createLinearGradient(-10, -18, 10, 18);
        g.addColorStop(0, a);
        g.addColorStop(1, b);
        c.fillStyle = g;
        c.beginPath();
        c.moveTo(0, -20);
        c.bezierCurveTo(17, -14, 15, 12, 0, 20);
        c.bezierCurveTo(-13, 10, -15, -12, 0, -20);
        c.fill();
        c.globalAlpha = 0.22;
        c.strokeStyle = "#fff";
        c.lineWidth = 0.8;
        c.beginPath();
        c.moveTo(0, -15);
        c.quadraticCurveTo(3, 0, 0, 15);
        c.stroke();
      }),
    );
    const heartPath = new Path2D(HEART_PATH);
    const hearts = ["#e6a3b3", "#c2607a", "#ecd9ad"].map((color) =>
      makeSprite(48, (c) => {
        c.translate(6, 6);
        c.scale(1.5, 1.5);
        c.fillStyle = color;
        c.shadowColor = color;
        c.shadowBlur = 5;
        c.fill(heartPath);
      }),
    );

    const rand = (a: number, b: number) => a + Math.random() * (b - a);
    const particles: Particle[] = [];
    const counts = [0, 0, 0];

    const place = (p: Particle, initial: boolean) => {
      p.phase = rand(0, Math.PI * 2);
      p.sprite = Math.floor(rand(0, 3));
      if (p.kind === 0) {
        p.x = rand(0, w);
        p.y = initial ? rand(0, h) : h + 10;
        p.vx = rand(-6, 6);
        p.vy = -rand(4, 16);
        p.size = rand(0.6, 1.9);
        p.alpha = rand(0.25, 0.75);
        p.sway = rand(0.6, 2);
      } else if (p.kind === 1) {
        p.x = rand(-0.05, 1.05) * w;
        p.y = initial ? rand(-h, 0) : rand(-60, -20);
        p.vx = rand(-12, 12);
        p.vy = rand(26, 58);
        p.size = rand(11, 21);
        p.rot = rand(0, Math.PI * 2);
        p.vr = rand(-0.9, 0.9);
        p.alpha = rand(0.5, 0.85);
        p.sway = rand(14, 34);
      } else {
        p.x = rand(0.03, 0.97) * w;
        p.y = initial ? rand(h, h * 1.7) : h + rand(20, 80);
        p.vx = 0;
        p.vy = rand(16, 34);
        p.size = rand(9, 17);
        p.rot = rand(-0.3, 0.3);
        p.vr = 0;
        p.alpha = rand(0.35, 0.7);
        p.sway = rand(10, 26);
      }
    };

    const spawn = (kind: 0 | 1 | 2, initial: boolean) => {
      const p: Particle = { kind, x: 0, y: 0, vx: 0, vy: 0, size: 1, rot: 0, vr: 0, phase: 0, sway: 0, alpha: 1, sprite: 0 };
      place(p, initial);
      particles.push(p);
      counts[kind] += 1;
    };

    let last = performance.now();
    let frame = 0;
    let firstFill = [true, true, true];

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const { opened: isOpen, festive: isFestive, forced } = mode.current;
      const active = isOpen || forced;
      const small = w < 640;
      const targets = [
        (small ? 20 : 38) * (isFestive ? 2 : 1),
        active ? (small ? 8 : 15) + (isFestive ? 8 : 0) : 0,
        active ? (small ? 5 : 9) + (isFestive ? 6 : 0) : 0,
      ];
      for (let k = 0 as 0 | 1 | 2; k < 3; k = (k + 1) as 0 | 1 | 2) {
        if (counts[k] < targets[k]) {
          const initial = firstFill[k];
          while (counts[k] < targets[k]) spawn(k, initial);
          firstFill[k] = false;
        }
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.phase += dt * (p.kind === 0 ? p.sway : 1.1);
        let gone = false;

        if (p.kind === 0) {
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          gone = p.y < -10 || p.x < -10 || p.x > w + 10;
          const a = p.alpha * (0.35 + 0.65 * Math.abs(Math.sin(p.phase)));
          ctx.globalAlpha = a * 0.16;
          ctx.fillStyle = "#ecd9ad";
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 3.2, 0, 6.2832);
          ctx.fill();
          ctx.globalAlpha = a;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, 6.2832);
          ctx.fill();
        } else if (p.kind === 1) {
          p.y += p.vy * dt;
          p.x += (p.vx + Math.sin(p.phase) * p.sway) * dt;
          p.rot += p.vr * dt;
          gone = p.y > h + 30;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.scale(1, 0.35 + 0.65 * Math.abs(Math.cos(p.phase * 1.3)));
          ctx.globalAlpha = p.alpha;
          ctx.drawImage(petals[p.sprite], -p.size / 2, -p.size / 2, p.size, p.size);
          ctx.restore();
        } else {
          p.y -= p.vy * dt;
          p.x += Math.sin(p.phase) * p.sway * dt;
          const fade = Math.min(1, (h - p.y) / 110) * Math.min(1, Math.max(0, (p.y - h * 0.08) / (h * 0.32)));
          gone = p.y < h * 0.08;
          if (fade > 0.01) {
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot + Math.sin(p.phase) * 0.12);
            ctx.globalAlpha = p.alpha * fade;
            ctx.drawImage(hearts[p.sprite], -p.size / 2, -p.size / 2, p.size, p.size);
            ctx.restore();
          }
        }

        if (gone) {
          if (counts[p.kind] > targets[p.kind]) {
            counts[p.kind] -= 1;
            particles.splice(i, 1);
          } else {
            place(p, false);
          }
        }
      }
      ctx.globalAlpha = 1;
      frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      firstFill = [true, true, true];
    };
  }, []);

  return <canvas ref={ref} className="ambient-canvas" aria-hidden="true" />;
}
