import { Section, Container, SectionHeading, Reveal } from "./ui";
import { CONTACT } from "../data/clients";
import { Mail, WhatsApp } from "./Icons";

const FOUNDERS = [
  {
    name: "Abdullah",
    role: "Founder & Creative Director",
    bio: "Designs brands that speak — from concept to execution. 5+ years across branding, design, and AI-driven creative production.",
    image: "/images/team/abdullah-new.webp",
  },
  {
    name: "Mohid",
    role: "Co-Founder & Head of Strategy",
    bio: "Driving the vision forward through performance campaigns and strategic growth initiatives.",
    image: "/images/team/mohid-new.webp",
  },
];

export default function Founders() {
  return (
    <Section id="founders" ariaLabel="Meet the founders">
      <Container className="py-24 sm:py-32">
        <SectionHeading
          eyebrow="The Team"
          title="Meet the Founders."
          sub="Two builders, one obsession: turning attention into clients — and clients into believers."
        />

        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
          {FOUNDERS.map((f, i) => (
            <Reveal key={f.name} delay={i * 120}>
              <article className="glass glass-hover group h-full rounded-3xl p-8 text-center sm:p-10">
                {/* avatar with soft blue rim-glow ring */}
                <div className="relative mx-auto h-32 w-32">
                  <div
                    aria-hidden="true"
                    className="absolute -inset-2 rounded-full bg-gradient-to-br from-blue-500/70 via-blue-400/30 to-ice/60 opacity-70 blur-[6px] transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <img
                    src={f.image}
                    alt={`${f.name} — ${f.role} at Dreamvate Network`}
                    loading="lazy"
                    className="relative h-full w-full rounded-full border-2 border-navy-950 object-cover shadow-[0_0_0_2px_rgba(76,147,247,0.65),0_0_30px_rgba(38,115,239,0.45)]"
                  />
                </div>

                <h3 className="mt-7 font-display text-2xl font-bold tracking-[-0.01em] text-snow">
                  {f.name}
                </h3>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.22em] text-blue-400">
                  {f.role}
                </p>
                <p className="mt-5 text-[14px] leading-relaxed text-mist">{f.bio}</p>

                <div className="mt-7 flex items-center justify-center gap-3">
                  <a
                    href={CONTACT.mailtoLink}
                    aria-label={`Email ${f.name}`}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-mist transition-all duration-300 hover:border-blue-400/50 hover:text-ice hover:shadow-[0_0_16px_rgba(38,115,239,0.4)]"
                  >
                    <Mail className="h-4 w-4" />
                  </a>
                  <a
                    href={CONTACT.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`WhatsApp ${f.name}`}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-mist transition-all duration-300 hover:border-blue-400/50 hover:text-ice hover:shadow-[0_0_16px_rgba(38,115,239,0.4)]"
                  >
                    <WhatsApp className="h-4 w-4" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
