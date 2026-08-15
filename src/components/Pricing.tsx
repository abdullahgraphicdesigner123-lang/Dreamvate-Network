import { PRICING } from "../data/clients";
import { Section, Container, SectionHeading, Reveal, cx, FloatingIcon } from "./ui";
import { Check, Graph } from "./Icons";

export default function Pricing() {
  return (
    <Section id="pricing" ariaLabel="Pricing plans">
      <FloatingIcon className="right-[5%] top-24" parallax={0.06} rot={8} bobSpeed={8.5}>
        <Graph />
      </FloatingIcon>

      <Container className="py-24 sm:py-32">
        <SectionHeading
          eyebrow="Pricing"
          title="Simple Plans, Real Growth."
          sub="Monthly plans with no long-term lock-in. Scale up when you're ready — scale down if you need to."
        />

        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3 lg:gap-5">
          {PRICING.map((tier, i) => (
            <Reveal key={tier.name} delay={i * 110} className={cx(tier.popular && "lg:-my-5")}>
              <div
                className={cx(
                  "relative h-full rounded-3xl transition-transform duration-500",
                  tier.popular
                    ? "bg-gradient-to-b from-blue-400/60 via-blue-500/25 to-blue-500/10 p-[1.5px] shadow-[0_24px_70px_-20px_rgba(38,115,239,0.55)]"
                    : "glass p-[1px]"
                )}
              >
                {tier.popular && (
                  <span className="absolute -top-3.5 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-gradient-to-r from-blue-500 to-blue-400 px-4 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-white shadow-[0_6px_20px_-4px_rgba(38,115,239,0.8)]">
                    Most Popular
                  </span>
                )}

                <div
                  className={cx(
                    "flex h-full flex-col rounded-3xl p-7 sm:p-8",
                    tier.popular ? "bg-navy-900/95" : "bg-navy-800/70 backdrop-blur-xl"
                  )}
                >
                  <h3 className="font-display text-xl font-bold tracking-[-0.01em] text-snow">
                    {tier.name}
                  </h3>
                  <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-mist">
                    {tier.for}
                  </p>

                  <div className="mt-6 flex items-baseline gap-2">
                    {tier.note && (
                      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-mist">
                        {tier.note}
                      </span>
                    )}
                    <span
                      className={cx(
                        "font-display text-[42px] font-bold leading-none tracking-[-0.02em]",
                        tier.popular
                          ? "bg-gradient-to-r from-blue-400 to-ice bg-clip-text text-transparent"
                          : "text-snow"
                      )}
                    >
                      {tier.price}
                    </span>
                    {tier.period && <span className="font-mono text-[12px] text-mist">{tier.period}</span>}
                  </div>

                  <ul className="mt-7 flex-1 space-y-3.5 border-t border-white/[0.07] pt-7">
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-start gap-3">
                        <span className="mt-0.5 text-blue-400">
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        <span className="text-[13.5px] leading-relaxed text-snow/85">{f}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#contact"
                    className={cx(
                      "mt-8 w-full px-6 py-3.5 text-center text-[14px] font-medium",
                      tier.popular ? "btn-primary" : "btn-ghost"
                    )}
                  >
                    Get Started
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <p className="mt-10 text-center font-mono text-[11px] uppercase tracking-[0.2em] text-mist/80">
            Every plan starts with a free discovery call — no obligation.
          </p>
        </Reveal>
      </Container>
    </Section>
  );
}
