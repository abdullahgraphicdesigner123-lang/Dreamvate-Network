import { CLIENTS } from "../data/clients";
import { Section, Container, Reveal } from "./ui";

function MarqueeContent({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <div className="flex shrink-0 items-center gap-12 pr-12 sm:gap-16 sm:pr-16" aria-hidden={ariaHidden || undefined}>
      {CLIENTS.map((c) => (
        <span key={c.slug + (ariaHidden ? "-dup" : "")} className="flex items-center gap-12 sm:gap-16">
          <span className="whitespace-nowrap font-display text-3xl font-bold tracking-[-0.01em] text-stroke transition-all duration-500 hover:text-ice sm:text-4xl lg:text-[40px]" style={{ WebkitTextStroke: "1px rgba(201,221,255,0.24)" }}>
            {c.name}
          </span>
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500/50" aria-hidden="true" />
        </span>
      ))}
    </div>
  );
}

export default function ClientsMarquee() {
  return (
    <Section ariaLabel="Selected clients">
      <Container className="py-12 sm:py-14">
        <Reveal>
          <p className="mb-8 text-center font-mono text-[12px] font-medium uppercase tracking-[0.3em] text-mist">
            Selected Clients
          </p>
        </Reveal>
        <Reveal delay={100}>
          <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
            <div className="marquee-track flex w-max" style={{ "--marquee-speed": "42s" } as React.CSSProperties}>
              <MarqueeContent />
              <MarqueeContent ariaHidden />
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
