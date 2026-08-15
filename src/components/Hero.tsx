import { lazy, Suspense } from "react";
import { Container, Reveal } from "./ui";
import { ArrowUpRight, Mail, WhatsApp } from "./Icons";
import { CONTACT } from "../data/clients";

const DigitalRobot = lazy(() => import("./DigitalRobot"));

const STATS = [
  { value: "5+", label: "Years Experience" },
  { value: "200+", label: "Satisfied Clients" },
  { value: "13+", label: "Industries Served" },
];

export default function Hero() {
  return (
    <section id="top" aria-label="Hero" className="relative overflow-hidden">
      {/* 3D background elements */}
      <div className="pointer-events-none absolute inset-0 perspective-wrapper z-0">
        <div
          className="absolute right-[5%] top-[15%] h-32 w-32 glass-sphere rotate-3d float-parallax md:h-48 md:w-48"
          style={{ "--rot-speed": "25s", "--parallax": 0.08 } as any}
        />
        <div
          className="absolute left-[5%] top-[45%] h-48 w-48 glass-ring rotate-3d float-parallax opacity-60 md:h-72 md:w-72 md:opacity-100"
          style={{ "--rot-speed": "35s", "--parallax": -0.05, "--rot-x": "60deg", "--rot-z": "20deg" } as any}
        />
        <div
          className="absolute bottom-[20%] right-[15%] h-16 w-16 glass-sphere rotate-3d float-parallax opacity-50 md:h-24 md:w-24 md:opacity-80"
          style={{ "--rot-speed": "15s", "--parallax": 0.12 } as any}
        />
      </div>

      <Suspense fallback={null}>
        <DigitalRobot />
      </Suspense>

      <Container className="!max-w-[1600px] relative z-10 flex min-h-[100svh] flex-col justify-center pb-24 pt-36 sm:pt-40 pointer-events-none">
        <div className="pointer-events-auto max-w-xl lg:max-w-3xl">
          <Reveal>
            <p className="inline-flex items-center gap-3 font-mono text-[12px] font-medium uppercase tracking-[0.24em] text-ice/90 sm:text-[13px]">
            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-blue-400" aria-hidden="true" />
            Faisalabad, Pakistan — Creative Agency for Growing Brands
          </p>
        </Reveal>

        <Reveal delay={110}>
          <h1 className="mt-7 max-w-4xl font-display text-[44px] font-bold leading-[1.04] tracking-[-0.02em] text-snow sm:text-6xl lg:text-[84px]">
            We Turn Attention
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-ice to-blue-400 bg-clip-text text-transparent">
              Into Clients.
            </span>
          </h1>
        </Reveal>

        <Reveal delay={220}>
          <p className="mt-7 max-w-2xl text-base leading-relaxed text-mist sm:text-lg">
            Branding, digital marketing, and web experiences built for business owners,
            clinics, and e-commerce brands who need more leads — not just likes.
          </p>
        </Reveal>

        <Reveal delay={330}>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a href={CONTACT.mailtoLink} className="btn-primary px-7 py-4 text-[15px]">
              <Mail className="h-4.5 w-4.5" />
              Email Us
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={CONTACT.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost px-7 py-4 text-[15px]"
            >
              <WhatsApp className="h-4.5 w-4.5 text-blue-400" />
              WhatsApp Us
            </a>
          </div>
        </Reveal>

        <Reveal delay={440}>
          <dl className="mt-16 grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6">
            {STATS.map((s, i) => (
              <div
                key={s.label}
                className={
                  "glass-card glass-card-hover p-5 sm:p-6 rounded-2xl " +
                  (i === 0 ? "" : "")
                }
              >
                <dd className="font-display text-3xl font-bold tracking-[-0.02em] text-snow">
                  <span className="bg-gradient-to-r from-blue-400 to-ice bg-clip-text text-transparent">
                    {s.value}
                  </span>
                </dd>
                <dt className="mt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-mist">
                  {s.label}
                </dt>
              </div>
            ))}
          </dl>
        </Reveal>
        </div>

        {/* scroll cue */}
        <div aria-hidden="true" className="pointer-events-none absolute bottom-7 left-1/2 hidden -translate-x-1/2 sm:block">
          <div className="flex h-10 w-6 items-start justify-center rounded-full border border-white/15 p-1.5">
            <div className="h-2 w-1 animate-bounce rounded-full bg-blue-400/80" />
          </div>
        </div>
      </Container>

      {/* fade into the marquee strip */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-navy-900/80"
      />
    </section>
  );
}
