import { useEffect, useRef } from "react";
import { CLIENTS } from "../data/clients";
import { Section, Container, SectionHeading, Reveal, ClientVisual } from "./ui";

const BLURBS = [
  {
    label: "Fast Turnaround",
    desc: "Assets and campaigns shipped on schedule — every time.",
  },
  {
    label: "Built for Every Platform",
    desc: "Meta, Google, Shopify, print — one system, every channel.",
  },
  {
    label: "On-Brand, Every Time",
    desc: "A visual system so consistent it becomes recognizable.",
  },
];

/**
 * Curved 3D gallery — horizontally arced, 3D-tilted cards in a seamless
 * infinite loop. Drag to scrub (with momentum), wheel + touch swipe, and
 * a slow ambient drift when idle. All animation happens on the GPU via
 * per-frame transforms in a single rAF loop.
 */
export default function Showcase() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const cardEls = useRef<Map<string, HTMLElement>>(new Map());
  const bases = useRef<Map<string, number>>(new Map());

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let offset = 0;
    let velocity = 0;
    let wheelPend = 0;
    let dragging = false;
    let lastX = 0;
    let hover = false;
    let lastInteract = 0;

    let cardW = 300;
    let cardH = 400;
    let total = 1;
    let half = 0.5;
    let center = 0;
    let top = 0;

    const layout = () => {
      const w = wrap.clientWidth;
      const h = wrap.clientHeight;
      cardH = Math.max(250, Math.min(470, h - 120));
      cardW = cardH * 0.78;
      center = w / 2;
      top = (h - cardH) / 2;
      const spacing = cardW + 26;
      total = CLIENTS.length * spacing;
      half = total / 2;
      cardEls.current.forEach((el, slug) => {
        const i = CLIENTS.findIndex((c) => c.slug === slug);
        bases.current.set(slug, i * spacing);
        el.style.width = `${cardW}px`;
        el.style.height = `${cardH}px`;
      });
    };

    const render = () => {
      cardEls.current.forEach((el, slug) => {
        const base = bases.current.get(slug) ?? 0;
        let sx = base - offset;
        if (sx > half) sx -= total;
        if (sx < -half) sx += total;
        const dist = Math.abs(sx) / half; // 0 = center, 1 = edge
        const angle = (sx / half) * 30;
        const z = -dist * 250;
        const op = dist < 0.5 ? 1 : Math.max(0, 1 - (dist - 0.5) / 0.5);
        el.style.opacity = String(op);
        el.style.visibility = op <= 0.015 ? "hidden" : "visible";
        el.style.zIndex = String(1000 - Math.round(dist * 1000));
        el.style.boxShadow = `0 24px 60px -28px rgba(38,115,239,${(0.55 * (1 - dist)).toFixed(3)})`;
        el.style.transform = `translate3d(${center - cardW / 2 + sx}px, ${top}px, ${z}px) rotateY(${angle.toFixed(3)}deg)`;
      });
    };

    const loop = () => {
      const now = performance.now();
      if (wheelPend !== 0) {
        offset += wheelPend;
        wheelPend = 0;
        lastInteract = now;
      }
      if (!dragging && velocity !== 0) {
        offset += velocity;
        velocity *= 0.94;
        if (Math.abs(velocity) < 0.15) velocity = 0;
      }
      if (!dragging && velocity === 0 && !hover && !reduced && now - lastInteract > 1600) {
        offset += 0.42; // ambient drift
      }
      offset = ((offset % total) + total) % total;
      render();
      raf = requestAnimationFrame(loop);
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      dragging = true;
      lastX = e.clientX;
      velocity = 0;
      lastInteract = performance.now();
      wrap.style.cursor = "grabbing";
      wrap.setPointerCapture(e.pointerId);
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      offset -= dx;
      velocity = velocity * 0.7 + -dx * 0.3;
      lastInteract = performance.now();
    };
    const onPointerUp = () => {
      if (!dragging) return;
      dragging = false;
      wrap.style.cursor = "grab";
      if (reduced) velocity = 0;
    };
    const onEnter = () => {
      hover = true;
    };
    const onLeave = () => {
      hover = false;
      lastInteract = performance.now();
    };
    const onWheel = (e: WheelEvent) => {
      if (!hover) return;
      e.preventDefault();
      const delta = (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * 0.9;
      wheelPend += delta;
      velocity = 0;
    };
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && target !== wrap && !wrap.contains(target)) return;
      if (e.key === "ArrowRight") {
        offset -= cardW + 26;
        lastInteract = performance.now();
      } else if (e.key === "ArrowLeft") {
        offset += cardW + 26;
        lastInteract = performance.now();
      }
    };

    layout();
    render();
    raf = requestAnimationFrame(loop);

    wrap.addEventListener("pointerdown", onPointerDown);
    wrap.addEventListener("pointermove", onPointerMove);
    wrap.addEventListener("pointerup", onPointerUp);
    wrap.addEventListener("pointercancel", onPointerUp);
    wrap.addEventListener("pointerenter", onEnter);
    wrap.addEventListener("pointerleave", onLeave);
    wrap.addEventListener("wheel", onWheel, { passive: false });
    wrap.addEventListener("keydown", onKey);
    window.addEventListener("resize", () => {
      layout();
      render();
    });

    return () => {
      cancelAnimationFrame(raf);
      wrap.removeEventListener("pointerdown", onPointerDown);
      wrap.removeEventListener("pointermove", onPointerMove);
      wrap.removeEventListener("pointerup", onPointerUp);
      wrap.removeEventListener("pointercancel", onPointerUp);
      wrap.removeEventListener("pointerenter", onEnter);
      wrap.removeEventListener("pointerleave", onLeave);
      wrap.removeEventListener("wheel", onWheel);
      wrap.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <Section id="work" ariaLabel="Our work showcase">
      <Container className="py-24 sm:py-32">
        <SectionHeading
          eyebrow="Our Work"
          title={
            <>
              Work That Works as <span className="bg-gradient-to-r from-blue-400 to-ice bg-clip-text text-transparent">Hard as You Do.</span>
            </>
          }
          sub="Drag through a living gallery of brands we've built — from food to fashion, clinics to public services."
        />

        {/* gallery strip */}
        <div
          ref={wrapRef}
          role="group"
          aria-roledescription="carousel"
          aria-label="Client work gallery — drag, scroll, or use arrow keys to explore"
          tabIndex={0}
          className="relative h-[430px] cursor-grab touch-pan-y select-none overflow-hidden [perspective:1500px] [mask-image:linear-gradient(90deg,transparent,black_7%,black_93%,transparent)] focus-visible:outline-2 focus-visible:outline-blue-400/70 sm:h-[520px] lg:h-[560px]"
        >
          {/* ambient glow behind the arc */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/[0.07] blur-3xl"
          />

          {/* center light-beam divider */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-y-6 left-1/2 z-10 -translate-x-1/2">
            <div className="beam-breathe absolute inset-y-0 -left-16 w-32 bg-gradient-to-b from-transparent via-blue-500/30 to-transparent blur-2xl" />
            <div className="h-full w-[2px] bg-gradient-to-b from-transparent via-blue-400/90 to-transparent shadow-[0_0_18px_rgba(76,147,247,0.9)]" />
          </div>

          {CLIENTS.map((client, i) => (
            <figure
              key={client.slug}
              ref={(el) => {
                if (el) cardEls.current.set(client.slug, el);
                else cardEls.current.delete(client.slug);
              }}
              className="absolute left-0 top-0 overflow-hidden rounded-2xl border border-white/10 bg-navy-800/85 will-change-transform"
              aria-label={`${client.name} — ${client.tag}`}
              style={{
                // initial estimate so there's no first-frame flash; corrected by layout()
                width: `min(340px, ${Math.round(window.innerWidth * 0.34)}px)`,
                height: `min(440px, ${Math.round(window.innerWidth * 0.44)}px)`,
              }}
            >
              <div className="h-[66%] w-full overflow-hidden">
                <ClientVisual client={client} eager={i < 3} />
              </div>
              <figcaption className="flex flex-col gap-2.5 p-4 sm:p-5">
                <span className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-400" aria-hidden="true" />
                  <span className="font-display text-[15px] font-semibold tracking-[-0.01em] text-snow">
                    {client.name}
                  </span>
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-mist">
                  {client.tag}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <Reveal delay={120}>
          <p className="mt-6 text-center font-mono text-[10.5px] uppercase tracking-[0.3em] text-mist/80">
            Drag · Scroll · Swipe — to explore
          </p>
        </Reveal>

        {/* feature blurbs */}
        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {BLURBS.map((b, i) => (
            <Reveal key={b.label} delay={i * 90}>
              <div className="glass glass-hover h-full rounded-2xl p-6 text-center">
                <span className="mx-auto block h-8 w-12" aria-hidden="true">
                  <svg viewBox="0 0 48 24" className="h-full w-full text-blue-400">
                    <path d="M2 20C14 4 30 4 46 18" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                    <circle cx="46" cy="18" r="2.6" fill="currentColor" />
                  </svg>
                </span>
                <h3 className="mt-4 font-display text-lg font-bold tracking-[-0.01em] text-snow">{b.label}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-mist">{b.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
