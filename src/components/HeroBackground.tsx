import { useEffect, useRef } from "react";

/**
 * Interactive "circuit glow" background.
 * A fine trace grid with data pulses travelling along the traces,
 * lit up by a teal glow that follows the cursor. Palette-locked.
 */
const BG = "#0B132B";
const LINE = "#3A506B";
const ACCENT = "#5BC0BE";

type Pulse = { gx: number; gy: number; dir: number; t: number; speed: number };

const DIRS: [number, number][] = [
  [1, 0],
  [0, 1],
  [-1, 0],
  [0, -1],
];

export default function HeroBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const mouse = { x: 0, y: 0, tx: 0, ty: 0, active: false };

    let w = 0;
    let h = 0;
    let gap = 64;
    let cols = 0;
    let rows = 0;
    let pulses: Pulse[] = [];
    let raf = 0;
    let visible = true;

    const spawn = (): Pulse => ({
      gx: Math.floor(Math.random() * (cols + 1)),
      gy: Math.floor(Math.random() * (rows + 1)),
      dir: Math.floor(Math.random() * 4),
      t: 0,
      speed: 0.006 + Math.random() * 0.012,
    });

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      gap = w < 640 ? 48 : 64;
      cols = Math.ceil(w / gap);
      rows = Math.ceil(h / gap);
      const count = Math.min(46, Math.round((cols * rows) / 14));
      pulses = Array.from({ length: count }, spawn);
      mouse.x = mouse.tx = w * 0.72;
      mouse.y = mouse.ty = h * 0.34;
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.tx = e.clientX - rect.left;
      mouse.ty = e.clientY - rect.top;
      mouse.active = true;
    };
    const onLeave = () => {
      mouse.active = false;
    };

    const hex = (c: string, a: number) => {
      const n = parseInt(c.slice(1), 16);
      return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
    };

    const draw = (time: number) => {
      raf = requestAnimationFrame(draw);
      if (!visible) return;

      mouse.x += (mouse.tx - mouse.x) * 0.08;
      mouse.y += (mouse.ty - mouse.y) * 0.08;
      // idle drift so the glow never sits dead still
      if (!mouse.active) {
        mouse.tx = w * (0.68 + Math.sin(time / 3400) * 0.12);
        mouse.ty = h * (0.34 + Math.cos(time / 4200) * 0.12);
      }

      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = BG;
      ctx.fillRect(0, 0, w, h);

      // soft glow under the cursor
      const glow = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, Math.max(w, h) * 0.42);
      glow.addColorStop(0, hex(ACCENT, 0.2));
      glow.addColorStop(0.45, hex("#1C2541", 0.5));
      glow.addColorStop(1, hex(BG, 0));
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      // trace grid, brighter near the cursor
      const reach = 260;
      ctx.lineWidth = 1;
      for (let gx = 0; gx <= cols; gx++) {
        const x = gx * gap + 0.5;
        const d = Math.abs(x - mouse.x);
        const a = 0.1 + Math.max(0, 1 - d / reach) * 0.35;
        ctx.strokeStyle = hex(LINE, a);
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let gy = 0; gy <= rows; gy++) {
        const y = gy * gap + 0.5;
        const d = Math.abs(y - mouse.y);
        const a = 0.1 + Math.max(0, 1 - d / reach) * 0.35;
        ctx.strokeStyle = hex(LINE, a);
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // junction nodes near the cursor
      for (let gx = 0; gx <= cols; gx++) {
        for (let gy = 0; gy <= rows; gy++) {
          const x = gx * gap;
          const y = gy * gap;
          const dx = x - mouse.x;
          const dy = y - mouse.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d > reach) continue;
          const k = 1 - d / reach;
          ctx.fillStyle = hex(ACCENT, 0.15 + k * 0.7);
          ctx.beginPath();
          ctx.arc(x, y, 1.2 + k * 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // data pulses
      for (let i = 0; i < pulses.length; i++) {
        const p = pulses[i];
        const [dx, dy] = DIRS[p.dir];
        const px = (p.gx + dx * p.t) * gap;
        const py = (p.gy + dy * p.t) * gap;
        const tail = gap * 0.9;

        const g = ctx.createLinearGradient(px, py, px - dx * tail, py - dy * tail);
        g.addColorStop(0, hex(ACCENT, 0.95));
        g.addColorStop(1, hex(ACCENT, 0));
        ctx.strokeStyle = g;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px - dx * tail, py - dy * tail);
        ctx.stroke();

        ctx.fillStyle = hex(ACCENT, 1);
        ctx.shadowColor = ACCENT;
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(px, py, 2.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        p.t += p.speed;
        if (p.t >= 1) {
          p.gx += dx;
          p.gy += dy;
          p.t = 0;
          if (p.gx < 0 || p.gy < 0 || p.gx > cols || p.gy > rows) {
            pulses[i] = spawn();
            continue;
          }
          // turn left/right sometimes, never reverse
          const r = Math.random();
          if (r < 0.28) p.dir = (p.dir + 1) % 4;
          else if (r < 0.56) p.dir = (p.dir + 3) % 4;
        }
      }
    };

    resize();
    window.addEventListener("resize", resize);
    canvas.parentElement?.addEventListener("pointermove", onMove);
    canvas.parentElement?.addEventListener("pointerleave", onLeave);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    io.observe(canvas);

    if (reduce) {
      // render a single still frame
      draw(0);
      cancelAnimationFrame(raf);
    } else {
      raf = requestAnimationFrame(draw);
    }

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
      canvas.parentElement?.removeEventListener("pointermove", onMove);
      canvas.parentElement?.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} className="hero-canvas" aria-hidden="true" />;
}
