import { lazy, Suspense } from "react";
import { Container } from "./ui";
import { ArrowUpRight, WhatsApp } from "./Icons";
import { CONTACT } from "../data/clients";

const DigitalRobot = lazy(() => import("./DigitalRobot"));
const STATS = [
  { value: "5+", label: "Years of experience" },
  { value: "200+", label: "Satisfied clients" },
  { value: "13+", label: "Industries served" },
];

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      <Container className="relative pb-16 pt-36 sm:pb-20 sm:pt-44 lg:pb-24">
        <div className="relative flex min-h-[470px] items-center lg:min-h-[520px]">
          <div className="relative z-10 w-full lg:w-[56%]">
            <p className="flex items-center gap-3 text-sm font-medium text-ice">
              <span className="h-2 w-2 rounded-full bg-blue-400" aria-hidden="true" />
              Creative agency · Faisalabad, Pakistan
            </p>
            <h1 id="hero-title" className="mt-7 max-w-2xl font-display text-[clamp(2.75rem,5.5vw,5rem)] font-bold leading-[1.08] tracking-[-0.045em] text-snow">
              We turn attention<br />
              <span className="text-gradient">into clients.</span>
            </h1>
            <p className="mt-7 max-w-lg text-base leading-8 text-mist sm:text-lg">
              Branding, digital marketing, and websites for businesses ready to grow.
              Bring us your ambition. We’ll help you take the next step.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#contact" className="btn-primary px-7 py-4 text-base">
                Start a project <ArrowUpRight className="h-4 w-4" />
              </a>
              <a href="#work" className="btn-ghost px-7 py-4 text-base">
                Explore our work <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
            <a href={CONTACT.whatsappLink} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm text-mist transition hover:text-snow">
              <WhatsApp className="h-4 w-4 text-blue-400" /> Prefer a quick chat? WhatsApp us
            </a>
          </div>
          <Suspense fallback={null}><DigitalRobot /></Suspense>
        </div>
        <dl className="relative z-10 mt-10 grid grid-cols-3 gap-4 border-t border-white/15 pt-8 sm:mt-14 sm:gap-10">
          {STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col">
              <dt className="mt-2 text-sm leading-6 text-mist">{stat.label}</dt>
              <dd className="order-first font-display text-3xl font-bold tracking-tight text-snow sm:text-4xl">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
