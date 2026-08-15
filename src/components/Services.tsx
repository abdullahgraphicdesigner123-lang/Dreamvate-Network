import { SERVICES } from "../data/clients";
import { Section, Container, SectionHeading, Reveal, FloatingIcon } from "./ui";
import { ArrowUpRight, Brush } from "./Icons";

export default function Services() {
  return (
    <Section id="services" ariaLabel="Services">
      <FloatingIcon className="right-[7%] top-24" parallax={0.06} rot={10} bobSpeed={8}>
        <Brush />
      </FloatingIcon>

      <Container className="py-24 sm:py-32">
        <SectionHeading
          eyebrow="What We Do"
          title={
            <>
              Everything Your Brand Needs
              <br className="hidden sm:block" /> to Convert.
            </>
          }
          sub="Six disciplines, one team — built for business owners, clinics, and e-commerce brands who need results on the ground."
        />

        <div className="flex flex-col gap-4">
          {SERVICES.map((s, i) => (
            <Reveal key={s.num} delay={i * 80}>
              <article className="glass-card glass-card-hover group relative overflow-hidden rounded-2xl">
                {/* light-trail edge on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-transparent via-blue-400/80 to-transparent transition-transform duration-700 ease-out group-hover:scale-x-100"
                />
                <div className="flex items-center gap-5 p-5 sm:gap-8 sm:p-7">
                  <span className="w-12 shrink-0 font-mono text-sm font-medium text-blue-400 sm:w-16 sm:text-base">
                    {s.num}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-lg font-bold tracking-[-0.01em] text-snow sm:text-2xl">
                      {s.title}
                    </h3>
                    <p className="mt-2 max-w-3xl text-[13.5px] leading-relaxed text-mist sm:text-[15px]">
                      {s.desc}
                    </p>
                  </div>
                  <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 text-ice opacity-0 transition-all duration-500 group-hover:border-blue-400/40 group-hover:opacity-100 sm:flex">
                    <ArrowUpRight className="h-4.5 w-4.5" />
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
