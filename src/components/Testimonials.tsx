import type { CSSProperties } from "react";
import { TESTIMONIALS } from "../data/clients";
import { Section, Container, SectionHeading, Reveal, FloatingIcon } from "./ui";
import { Quote, Chat } from "./Icons";

const ROW_CONFIG: Record<1 | 2 | 3, { speed: string; reverse: boolean }> = {
  1: { speed: "48s", reverse: false },
  2: { speed: "62s", reverse: true },
  3: { speed: "54s", reverse: false },
};

function Row({ row }: { row: 1 | 2 | 3 }) {
  const items = TESTIMONIALS.filter((t) => t.row === row);
  const cfg = ROW_CONFIG[row];
  return (
    <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
      <div
        className="marquee-track flex w-max gap-5 py-2"
        style={
          {
            "--marquee-speed": cfg.speed,
            animationDirection: cfg.reverse ? "reverse" : "normal",
          } as CSSProperties
        }
      >
        {[false, true].map((dup) => (
          <div key={dup ? "dup" : "main"} className="flex shrink-0 gap-5" aria-hidden={dup || undefined}>
            {items.map((t) => (
              <figure
                key={t.client.slug + (dup ? "-dup" : "")}
                className="glass glass-hover flex w-[300px] shrink-0 flex-col rounded-2xl p-6 sm:w-[350px]"
              >
                <Quote className="h-5 w-5 text-blue-400/80" />
                <blockquote className="mt-4 flex-1 text-[14px] leading-relaxed text-snow/90">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-white/[0.07] pt-5">
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-display text-[12px] font-bold text-white"
                    style={{
                      background: `linear-gradient(135deg, ${t.client.palette[0]}, ${t.client.palette[1]})`,
                      boxShadow: "0 0 0 2px rgba(76,147,247,0.35), 0 0 16px rgba(38,115,239,0.4)",
                    }}
                    aria-hidden="true"
                  >
                    {t.client.initials}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate font-display text-[14px] font-semibold text-snow">
                      {t.client.name}
                    </span>
                    <span className="mt-0.5 block truncate font-mono text-[9.5px] uppercase tracking-[0.18em] text-mist">
                      {t.client.industry}
                    </span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Testimonials() {
  return (
    <Section ariaLabel="Client testimonials">
      <FloatingIcon className="left-[6%] top-28" parallax={0.05} rot={-10} bobSpeed={10}>
        <Chat />
      </FloatingIcon>

      <Container className="py-24 sm:py-32">
        <SectionHeading
          eyebrow={
            <>
              Client Testimonials <span aria-hidden="true">💬</span>
            </>
          }
          title="What Clients Are Saying."
          sub="Real businesses, real growth — in their words. Every row is a different industry, every card a different outcome."
        />

        <div className="-mx-5 space-y-5 sm:-mx-8 lg:-mx-10">
          {([1, 2, 3] as const).map((row, i) => (
            <Reveal key={row} delay={i * 100}>
              <Row row={row} />
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
