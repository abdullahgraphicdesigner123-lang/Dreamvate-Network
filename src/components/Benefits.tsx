import { Section, Container, SectionHeading, Reveal } from "./ui";
import { Cross, Check } from "./Icons";
import Logo from "./Logo";

const PAINS = [
  "Posting inconsistently and hoping something sticks",
  "Ad spend with no clear idea what it returns",
  "DIY design that looks cheap — and doesn't convert",
  "Juggling three or four freelancers across different tools",
  "No unified brand story across your platforms",
];

const GAINS = [
  "One unified content system, on schedule every week",
  "Performance-tracked campaigns with clear ROI reporting",
  "Conversion-built design engineered to sell, not decorate",
  "One dedicated team for every touchpoint — one point of contact",
  "A brand story that compounds trust month over month",
];

export default function Benefits() {
  return (
    <Section ariaLabel="The Dreamvate difference">
      <Container className="py-24 sm:py-32">
        <SectionHeading
          eyebrow="The Difference"
          title={
            <>
              Without Dreamvate <span className="text-mist/50">vs</span>{" "}
              <span className="bg-gradient-to-r from-blue-400 to-ice bg-clip-text text-transparent">With Dreamvate.</span>
            </>
          }
        />

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_auto_1fr] lg:gap-8">
          {/* pains */}
          <Reveal delay={80}>
            <div className="glass-card glass-card-hover cursor-default rounded-3xl p-6 sm:p-8">
              <p className="font-mono text-[12px] uppercase tracking-[0.26em] text-mist">
                Without Dreamvate
              </p>
              <ul className="mt-6 space-y-4">
                {PAINS.map((p) => (
                  <li key={p} className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-white/10 text-mist/70">
                      <Cross className="h-2.5 w-2.5" />
                    </span>
                    <span className="text-[14px] leading-relaxed text-mist">{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* rotating ring centerpiece */}
          <Reveal delay={160} className="mx-auto">
            <div
              aria-hidden="true"
              className="relative flex h-64 w-64 items-center justify-center lg:h-[340px] lg:w-[340px]"
            >
              {/* soft bloom */}
              <div className="absolute inset-4 rounded-full bg-blue-500/20 blur-3xl" />
              {/* rotating gradient ring */}
              <div className="rotating-ring absolute inset-2 rounded-full opacity-80" />
              {/* inner mask */}
              <div className="absolute inset-[9px] rounded-full border border-white/10 bg-navy-950/90 backdrop-blur-md" />
              {/* orbiting particles */}
              <div className="ring-spin absolute inset-0">
                <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-ice shadow-[0_0_12px_rgba(201,221,255,0.9)]" />
                <span className="absolute bottom-[12%] right-[6%] h-1.5 w-1.5 rounded-full bg-blue-400 shadow-[0_0_10px_rgba(76,147,247,0.9)]" />
                <span className="absolute left-[10%] top-[38%] h-1 w-1 rounded-full bg-ice/80 shadow-[0_0_8px_rgba(201,221,255,0.7)]" />
              </div>
              {/* center content */}
              <div className="relative z-10 flex flex-col items-center gap-2 px-6 text-center">
                <Logo className="scale-90" />
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-mist">
                  The Dreamvate Edge
                </p>
              </div>
            </div>
          </Reveal>

          {/* gains */}
          <Reveal delay={240}>
            <div className="glass-card glass-card-hover cursor-default rounded-3xl border-blue-400/25 p-6 sm:p-8">
              <p className="font-mono text-[12px] uppercase tracking-[0.26em] text-blue-400">
                With Dreamvate
              </p>
              <ul className="mt-6 space-y-4">
                {GAINS.map((g) => (
                  <li key={g} className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-blue-400 text-white shadow-[0_0_12px_rgba(38,115,239,0.6)]">
                      <Check className="h-2.5 w-2.5" />
                    </span>
                    <span className="text-[14px] leading-relaxed text-snow/90">{g}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
