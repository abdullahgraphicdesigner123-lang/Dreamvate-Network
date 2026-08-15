import { useState } from "react";
import { FAQS } from "../data/clients";
import { Section, Container, SectionHeading, Reveal, cx } from "./ui";
import { ChevronDown } from "./Icons";

export default function FAQ() {
  const [open, setOpen] = useState<number>(0);

  return (
    <Section ariaLabel="Frequently asked questions">
      <Container className="py-24 sm:py-32">
        <div className="mx-auto max-w-3xl">
          <SectionHeading eyebrow="FAQ" title="Questions? Answered." />

          <div className="flex flex-col gap-3.5">
            {FAQS.map((item, i) => {
              const isOpen = open === i;
              return (
                <Reveal key={item.q} delay={i * 60}>
                  <div
                    className={cx(
                      "glass overflow-hidden rounded-2xl transition-colors duration-500",
                      isOpen && "border-blue-400/35"
                    )}
                  >
                    <h3>
                      <button
                        type="button"
                        onClick={() => setOpen(isOpen ? -1 : i)}
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${i}`}
                        id={`faq-button-${i}`}
                        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                      >
                        <span className="font-display text-[15.5px] font-semibold tracking-[-0.01em] text-snow sm:text-[17px]">
                          {item.q}
                        </span>
                        <span
                          aria-hidden="true"
                          className={cx(
                            "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 text-ice transition-all duration-500",
                            isOpen
                              ? "rotate-180 border-blue-400/50 bg-blue-500/20"
                              : "bg-transparent"
                          )}
                        >
                          <ChevronDown className="h-3.5 w-3.5" />
                        </span>
                      </button>
                    </h3>
                    <div
                      id={`faq-panel-${i}`}
                      role="region"
                      aria-labelledby={`faq-button-${i}`}
                      className={cx(
                        "grid transition-all duration-500 ease-out",
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      )}
                    >
                      <div className="overflow-hidden">
                        <p className="px-6 pb-6 text-[14px] leading-relaxed text-mist">
                          {item.a}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Container>
    </Section>
  );
}
