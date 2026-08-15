import { useEffect, useRef, useState, type ReactNode, type CSSProperties } from "react";
import type { Client } from "../data/clients";

export const cx = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(" ");

/* ------------------------------------------------------------------ */
/* Scroll reveal wrapper — fade + 16–24px slide, staggered via delay   */
/* ------------------------------------------------------------------ */

export function Reveal({
  children,
  delay = 0,
  className,
  style,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cx("reveal", visible && "reveal-visible", className)}
      style={{ transitionDelay: `${delay}ms`, ...style }}
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Section shell — translucent navy over the ambient background        */
/* ------------------------------------------------------------------ */

export function Section({
  id,
  className,
  children,
  ariaLabel,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
}) {
  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={cx(
        "relative border-y border-white/[0.04] bg-navy-900/60 backdrop-blur-xl",
        className
      )}
    >
      {children}
    </section>
  );
}

export function Container({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return <div className={cx("mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10", className)}>{children}</div>;
}

/* ------------------------------------------------------------------ */
/* Section heading — mono eyebrow + display headline + subhead         */
/* ------------------------------------------------------------------ */

export function SectionHeading({
  eyebrow,
  title,
  sub,
  align = "center",
  id,
}: {
  eyebrow: ReactNode;
  title: ReactNode;
  sub?: string;
  align?: "center" | "left";
  id?: string;
}) {
  return (
    <div className={cx("mb-12 sm:mb-16", align === "center" ? "text-center" : "text-left")}>
      <Reveal>
        <p className="font-mono text-[12.5px] font-medium uppercase tracking-[0.28em] text-blue-400">
          {eyebrow}
        </p>
      </Reveal>
      <Reveal delay={90}>
        <h2
          id={id}
          className="mt-4 font-display text-3xl font-bold tracking-[-0.02em] text-snow text-gradient sm:text-4xl lg:text-[44px] lg:leading-[1.08]"
        >
          {title}
        </h2>
      </Reveal>
      {sub && (
        <Reveal delay={180}>
          <p
            className={cx(
              "mt-5 max-w-2xl text-[15px] leading-relaxed text-mist sm:text-base",
              align === "center" && "mx-auto"
            )}
          >
            {sub}
          </p>
        </Reveal>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Client visual — real image when present, gradient placeholder else  */
/* ------------------------------------------------------------------ */

export function ClientVisual({
  client,
  className,
  eager = false,
}: {
  client: Client;
  className?: string;
  eager?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  if (client.image && !failed) {
    return (
      <img
        src={client.image}
        alt={`${client.name} — ${client.category} work by Dreamvate Network`}
        loading={eager ? "eager" : "lazy"}
        draggable={false}
        onError={() => setFailed(true)}
        className={cx("h-full w-full select-none object-cover", className)}
      />
    );
  }

  // Abstract industry-toned gradient placeholder
  return (
    <div
      aria-label={`${client.name} — ${client.category} placeholder artwork`}
      role="img"
      className={cx("relative h-full w-full overflow-hidden", className)}
      style={{
        background: `linear-gradient(140deg, ${client.palette[0]} 0%, #0b1024 55%, ${client.palette[1]} 130%)`,
      }}
    >
      {/* subtle grid texture */}
      <div
        className="absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(201,221,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(201,221,255,0.5) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
        aria-hidden="true"
      />
      {/* glow bloom */}
      <div
        className="absolute -right-10 -top-12 h-44 w-44 rounded-full opacity-40 blur-2xl"
        style={{ background: client.palette[1] }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="font-display text-5xl font-bold text-transparent sm:text-6xl" style={{ WebkitTextStroke: "1.5px rgba(201,221,255,0.5)" }}>
          {client.initials}
        </span>
      </div>
      <span className="absolute bottom-3 left-3 font-mono text-[10px] uppercase tracking-[0.22em] text-ice/60">
        {client.tag}
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Floating glassy 3D decor element (one per major section)            */
/* ------------------------------------------------------------------ */

export function FloatingIcon({
  className,
  children,
  parallax = 0.04,
  bobSpeed = 9,
  rot = -8,
}: {
  className?: string;
  children: ReactNode;
  parallax?: number;
  bobSpeed?: number;
  rot?: number;
}) {
  return (
    <div
      aria-hidden="true"
      className={cx("pointer-events-none absolute z-[1] hidden md:block", className)}
    >
      <div className="float-parallax" style={{ "--parallax": parallax } as CSSProperties}>
        <div
          className="float-bob"
          style={{ "--bob-speed": `${bobSpeed}s`, "--rot": `${rot}deg` } as CSSProperties}
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-ice shadow-[0_15px_35px_-10px_rgba(38,115,239,0.5),inset_0_2px_15px_rgba(255,255,255,0.2),inset_0_-2px_10px_rgba(38,115,239,0.3)] backdrop-blur-xl">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
