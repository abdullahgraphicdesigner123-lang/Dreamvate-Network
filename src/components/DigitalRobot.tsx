import { useEffect, useRef } from "react";
import { cx } from "./ui";

const HOLOGRAMS = [
  { label: "SEO Optimization", icon: "🔍", top: "10%", left: "15%", delay: "0s", depth: 0.15 },
  { label: "Data Analytics", icon: "📈", top: "30%", right: "2%", delay: "1s", depth: 0.08 },
  { label: "Social Media", icon: "📱", bottom: "25%", right: "8%", delay: "2.5s", depth: 0.18 },
  { label: "Paid Ads", icon: "🎯", bottom: "12%", left: "20%", delay: "1.5s", depth: 0.25 },
  { label: "UI/UX Design", icon: "✨", top: "50%", left: "5%", delay: "3s", depth: 0.1 },
];

export default function DigitalRobot() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    // Disable intensive parallax on touch devices or reduced motion
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    
    if (!canHover || reduced) {
      return; 
    }

    let raf: number;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const onMouseMove = (e: MouseEvent) => {
      // Normalize mouse coordinates (-1 to 1)
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      
      targetX = x * -35; 
      targetY = y * -35;
    };

    const loop = () => {
      // Extremely smooth interpolation
      currentX += (targetX - currentX) * 0.06;
      currentY += (targetY - currentY) * 0.06;
      
      // Expose properties to CSS for hardware-accelerated transforms
      el.style.setProperty("--px", `${currentX}px`);
      el.style.setProperty("--py", `${currentY}px`);
      
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div 
      ref={containerRef}
      className="pointer-events-none absolute inset-y-0 right-0 z-0 hidden w-[50%] items-center justify-center lg:flex overflow-visible"
    >
      
      {/* Deep Glowing Auras */}
      <div className="absolute top-1/2 left-1/2 h-[550px] w-[550px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/15 blur-[120px] mix-blend-screen animate-pulse" />
      <div className="absolute top-1/2 left-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/20 blur-[80px] mix-blend-screen" />
      
      {/* Robot Core */}
      <div 
        className="relative h-full w-full max-h-[600px] max-w-[600px] flex items-center justify-center"
        style={{ transform: `translate3d(calc(var(--px, 0px) * 1.5), calc(var(--py, 0px) * 1.5), 0)` } as any}
      >
        <div className="float-bob w-full h-full" style={{ "--bob-speed": "7s" } as any}>
          <img
            src="/robot-transparent.png"
            alt="Premium AI Digital Marketing Robot"
            className="h-full w-full object-contain drop-shadow-[0_20px_50px_rgba(38,115,239,0.3)]"
            fetchPriority="high"
            decoding="async"
          />
        </div>
      </div>

      {/* Holographic Floating Panels */}
      {HOLOGRAMS.map((h, i) => (
        <div
          key={i}
          className="absolute"
          style={{
            top: h.top,
            bottom: h.bottom,
            left: h.left,
            right: h.right,
            transform: `translate3d(calc(var(--px, 0px) * ${h.depth * 25}), calc(var(--py, 0px) * ${h.depth * 25}), 0)`,
          } as any}
        >
          <div 
            className="float-bob flex items-center gap-3 rounded-2xl border border-blue-400/20 bg-blue-900/10 backdrop-blur-md px-5 py-3.5 text-[13.5px] font-semibold tracking-wide text-blue-50 shadow-[0_15px_35px_-5px_rgba(38,115,239,0.25),inset_0_1px_1px_rgba(255,255,255,0.15)]"
            style={{ animationDelay: h.delay, "--bob-speed": `${5 + (i * 1.5)}s` } as any}
          >
            <span className="text-lg drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">{h.icon}</span>
            <span>{h.label}</span>
          </div>
        </div>
      ))}

    </div>
  );
}
