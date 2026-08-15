import { useEffect, useRef, useState } from "react";
import { PROCESS } from "../data/clients";
import { Section, Container, SectionHeading, Reveal, cx } from "./ui";
import { ArrowRight } from "./Icons";

const CYCLE_MS = 3600;

export default function Process() {
  const [active, setActive] = useState(0);
  const hoverRef = useRef(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || paused) return;
    const id = window.setInterval(() => {
      if (!hoverRef.current) {
        setActive((a) => (a + 1) % PROCESS.length);
      }
    }, CYCLE_MS);
    return () => window.clearInterval(id);
  }, [paused]);

  return (
    <Section ariaLabel="How we work">
      <Container className="py-24 sm:py-32">
        <SectionHeading
          eyebrow="How We Work"
          title={
            <>
              From First Call to <span className="bg-gradient-to-r from-blue-400 to-ice bg-clip-text text-transparent">Full Growth.</span>
            </>
          }
          sub="Four steps, one clear path — no guesswork, no handoff chaos. Just a system that builds momentum."
        />

        <div
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          onMouseLeave={() => setPaused(false)}
          role="list"
          aria-label="Our process steps"
        >
          {PROCESS.map((step, i) => {
            const isActive = i === active;
            return (
              <Reveal key={step.num} delay={i * 90}>
                <button
                  type="button"
                  role="listitem"
                  onMouseEnter={() => {
                    hoverRef.current = true;
                    setPaused(true);
                    setActive(i);
                  }}
                  onMouseLeave={() => {
                    hoverRef.current = false;
                  }}
                  onFocus={() => {
                    hoverRef.current = true;
                    setPaused(true);
                    setActive(i);
                  }}
                  onBlur={() => {
                    hoverRef.current = false;
                    setPaused(false);
                  }}
                  aria-pressed={isActive}
                  aria-label={`Step ${step.num}: ${step.title}. ${step.desc}`}
                  className={cx(
                    "group relative h-full overflow-hidden rounded-2xl p-6 text-left transition-all duration-700 ease-out sm:p-7",
                    isActive
                      ? "border border-blue-400/60 bg-gradient-to-br from-blue-500 via-blue-500/90 to-blue-400 shadow-[0_16px_50px_-12px_rgba(38,115,239,0.55)]"
                      : "glass-card glass-card-hover"
                  )}
                >
                  <div className="flex items-start justify-between">
                    <span
                      className={cx(
                        "font-mono text-[13px] font-medium tracking-[0.14em] transition-colors duration-500",
                        isActive ? "text-ice" : "text-blue-400"
                      )}
                    >
                      STEP {step.num}
                    </span>
                    <span
                      aria-hidden="true"
                      className={cx(
                        "h-1.5 w-1.5 rounded-full transition-colors duration-500",
                        isActive ? "bg-ice" : "bg-blue-500/60"
                      )}
                    />
                  </div>

                  <h3
                    className={cx(
                      "mt-5 font-display text-2xl font-bold tracking-[-0.01em] transition-colors duration-500",
                      isActive ? "text-white" : "text-snow"
                    )}
                  >
                    {step.title}
                  </h3>

                  <p
                    className={cx(
                      "mt-3 text-[13.5px] leading-relaxed transition-colors duration-500",
                      isActive ? "text-ice/95" : "text-mist"
                    )}
                  >
                    {step.desc}
                  </p>

                  <span
                    className={cx(
                      "mt-6 inline-flex items-center gap-2 font-mono text-[11.5px] font-medium uppercase tracking-[0.16em] transition-all duration-500",
                      isActive
                        ? "translate-y-0 text-white opacity-100"
                        : "translate-y-2 text-ice opacity-0"
                    )}
                  >
                    Learn More
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </button>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
