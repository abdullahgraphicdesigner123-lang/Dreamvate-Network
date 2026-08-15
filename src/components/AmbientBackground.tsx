import { useEffect, useRef } from "react";

/* ------------------------------------------------------------------ */
/* Fixed ambient canvas — an electric-blue light trail arcing through  */
/* a navy void, with drifting particles, volumetric haze and a         */
/* scroll-linked parallax/fade. Sits behind every section.             */
/* ------------------------------------------------------------------ */

interface Particle {
  x: number;
  y: number;
  r: number;
  s: number;
  a: number;
  drift: number;
  tw: number;
}

export function AmbientBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = window.innerWidth;
    let h = window.innerHeight;
    let scrollY = window.scrollY;
    let raf = 0;
    let t0 = performance.now();

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const particles: Particle[] = [];
    const COUNT = reduced ? 0 : Math.min(80, Math.round(w / 18));
    for (let i = 0; i < COUNT; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.7 + 0.5,
        s: Math.random() * 0.22 + 0.06,
        a: Math.random() * 0.5 + 0.12,
        drift: Math.random() * 0.24 - 0.12,
        tw: Math.random() * Math.PI * 2,
      });
    }

    const bezier = (
      t: number,
      p0: [number, number],
      c1: [number, number],
      c2: [number, number],
      p1: [number, number]
    ): [number, number] => {
      const u = 1 - t;
      return [
        u * u * u * p0[0] + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t * t * t * p1[0],
        u * u * u * p0[1] + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t * t * t * p1[1],
      ];
    };

    // The signature ascending arc — bottom-left to top-right
    const p0: [number, number] = [w * 0.04, h * 0.92];
    const c1: [number, number] = [w * 0.24, h * 1.06];
    const c2: [number, number] = [w * 0.62, h * 0.02];
    const p1: [number, number] = [w * 0.96, h * 0.06];
    const trail: Array<[number, number]> = [];
    const TRAIL_LEN = 46;

    const drawTrailStatic = () => {
      // faint full path hint
      ctx.save();
      ctx.setLineDash([2, 10]);
      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(76,147,247,0.13)";
      ctx.beginPath();
      for (let i = 0; i <= 100; i++) {
        const [x, y] = bezier(i / 100, p0, c1, c2, p1);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();
    };

    const draw = (now: number) => {
      const tSec = (now - t0) / 1000;

      // ---- base vertical gradient
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, "#0B1024");
      bg.addColorStop(0.45, "#080D1E");
      bg.addColorStop(1, "#05070F");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // ---- top-down spotlight
      const sp = ctx.createRadialGradient(w * 0.5, -h * 0.12, 0, w * 0.5, -h * 0.12, Math.max(w, h) * 0.8);
      sp.addColorStop(0, "rgba(76,147,247,0.13)");
      sp.addColorStop(0.5, "rgba(38,115,239,0.04)");
      sp.addColorStop(1, "rgba(38,115,239,0)");
      ctx.fillStyle = sp;
      ctx.fillRect(0, 0, w, h);

      // ---- volumetric haze blobs (drifting)
      const haze = (ox: number, oy: number, r: number, alpha: number, phase: number) => {
        const x = ox + Math.sin(tSec * 0.08 + phase) * w * 0.06;
        const y = oy + Math.cos(tSec * 0.06 + phase) * h * 0.05;
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, `rgba(38,115,239,${alpha})`);
        g.addColorStop(1, "rgba(38,115,239,0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      };
      haze(w * 0.18, h * 0.3, w * 0.4, 0.05, 0);
      haze(w * 0.85, h * 0.72, w * 0.42, 0.05, 2.4);

      // ---- vignette
      const vg = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.35, w / 2, h / 2, Math.max(w, h) * 0.75);
      vg.addColorStop(0, "rgba(5,7,15,0)");
      vg.addColorStop(1, "rgba(5,7,15,0.55)");
      ctx.fillStyle = vg;
      ctx.fillRect(0, 0, w, h);

      // ---- scroll-linked fade + parallax
      const fade = Math.max(0.18, 1 - scrollY / 950);
      const parallax = -scrollY * 0.14;
      drawTrailStatic();

      // ---- the light trail
      const cycle = 9.5;
      const raw = reduced ? 0.42 : (tSec % cycle) / cycle;
      const s = raw < 0.5 ? 2 * raw * raw : 1 - Math.pow(-2 * raw + 2, 2) / 2; // easeInOut
      const [hx, hy] = bezier(s, p0, c1, c2, p1);
      // gentle organic wobble
      const wob = Math.sin(s * Math.PI * 4) * (1 - s) * 14;
      const nx = hx - wob * 0.35;
      const ny = hy + wob;

      trail.unshift([nx, ny + parallax]);
      if (trail.length > TRAIL_LEN) trail.pop();

      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      // outer soft glow pass
      for (let i = 0; i < trail.length - 1; i++) {
        const alpha = Math.pow(1 - i / trail.length, 2) * 0.16 * fade;
        if (alpha <= 0.003) continue;
        ctx.strokeStyle = `rgba(38,115,239,${alpha})`;
        ctx.lineWidth = 22 * (1 - i / trail.length) + 4;
        ctx.beginPath();
        ctx.moveTo(trail[i][0], trail[i][1]);
        ctx.lineTo(trail[i + 1][0], trail[i + 1][1]);
        ctx.stroke();
      }
      // bright core pass
      for (let i = 0; i < trail.length - 1; i++) {
        const alpha = Math.pow(1 - i / trail.length, 2.2) * 0.9 * fade;
        if (alpha <= 0.004) continue;
        const mix = i / trail.length;
        ctx.strokeStyle = `rgba(${Math.round(38 + (201 - 38) * mix)}, ${Math.round(115 + (221 - 115) * mix)}, ${Math.round(239 + (255 - 239) * mix)}, ${alpha})`;
        ctx.lineWidth = 7 * (1 - i / trail.length) + 0.6;
        ctx.beginPath();
        ctx.moveTo(trail[i][0], trail[i][1]);
        ctx.lineTo(trail[i + 1][0], trail[i + 1][1]);
        ctx.stroke();
      }
      // comet head
      const headG = ctx.createRadialGradient(nx, ny + parallax, 0, nx, ny + parallax, 34);
      headG.addColorStop(0, `rgba(225,240,255,${0.95 * fade})`);
      headG.addColorStop(0.35, `rgba(76,147,247,${0.5 * fade})`);
      headG.addColorStop(1, "rgba(38,115,239,0)");
      ctx.fillStyle = headG;
      ctx.beginPath();
      ctx.arc(nx, ny + parallax, 34, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // ---- particles
      if (!reduced) {
        ctx.save();
        for (const p of particles) {
          p.y -= p.s;
          p.x += p.drift;
          p.tw += 0.02;
          if (p.y < -8) {
            p.y = h + 8;
            p.x = Math.random() * w;
          }
          if (p.x < -8) p.x = w + 8;
          if (p.x > w + 8) p.x = -8;
          const a = p.a * (0.6 + 0.4 * Math.sin(p.tw)) * fade;
          ctx.fillStyle = `rgba(201,221,255,${a})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);

    const onScroll = () => {
      scrollY = window.scrollY;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div aria-hidden="true" className="fixed inset-0 -z-10">
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Cursor-follow ambient glow — soft radial blue light with lag,       */
/* mix-blend screen. Disabled on touch + prefers-reduced-motion.       */
/* ------------------------------------------------------------------ */

export function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) {
      el.style.display = "none";
      return;
    }
    let tx = -1000;
    let ty = -1000;
    let x = -1000;
    let y = -1000;
    let visible = false;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      visible = true;
    };
    const onLeave = () => {
      visible = false;
    };
    const loop = () => {
      tx += (x - tx) * 0.13; // ~150-200ms ease-out lag
      ty += (y - ty) * 0.13;
      el.style.opacity = visible ? "1" : "0";
      el.style.transform = `translate3d(${tx}px, ${ty}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[15] h-[480px] w-[480px] rounded-full opacity-0 mix-blend-screen transition-opacity duration-300"
      style={{
        background:
          "radial-gradient(circle, rgba(38,115,239,0.15) 0%, rgba(76,147,247,0.07) 38%, transparent 68%)",
      }}
    />
  );
}
