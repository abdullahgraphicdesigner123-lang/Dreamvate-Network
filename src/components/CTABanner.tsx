import { Section, Container, Reveal } from "./ui";
import { CONTACT } from "../data/clients";
import { ArrowUpRight, Mail, WhatsApp } from "./Icons";
import ContactForm from "./ContactForm";

export default function CTABanner() {
  return (
    <Section id="contact" ariaLabel="Start a project">
      <Container className="py-24 sm:py-32">
        <Reveal>
          <div className="glass relative overflow-hidden rounded-[32px] px-6 py-16 text-center sm:px-12 sm:py-24">
            {/* signature light-trail arcing behind the copy */}
            <svg
              aria-hidden="true"
              viewBox="0 0 800 400"
              className="pointer-events-none absolute left-1/2 top-1/2 w-[860px] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-60"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="cta-trail" x1="0" y1="1" x2="1" y2="0">
                  <stop offset="0" stopColor="#2673EF" stopOpacity="0" />
                  <stop offset="0.5" stopColor="#4C93F7" stopOpacity="0.5" />
                  <stop offset="1" stopColor="#C9DDFF" stopOpacity="0.1" />
                </linearGradient>
              </defs>
              <path
                d="M60 360 C 220 420, 300 60, 520 80 S 760 40, 780 60"
                fill="none"
                stroke="url(#cta-trail)"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>

            <div
              aria-hidden="true"
              className="absolute left-1/2 top-0 h-40 w-[520px] -translate-x-1/2 rounded-full bg-blue-500/15 blur-3xl"
            />

            <p className="relative font-mono text-[12px] font-medium uppercase tracking-[0.28em] text-blue-400">
              Have a Project in Mind?
            </p>
            <h2 className="relative mx-auto mt-5 max-w-3xl font-display text-3xl font-bold leading-[1.08] tracking-[-0.02em] text-snow sm:text-5xl">
              Ready to Build a Brand That{" "}
              <span className="bg-gradient-to-r from-blue-400 to-ice bg-clip-text text-transparent">
                Doesn't Blend In?
              </span>
            </h2>
            <p className="relative mx-auto mt-6 max-w-xl text-[15px] leading-relaxed text-mist sm:text-base">
              Let's turn your next idea into a brand people remember. Tell us what you
              have in mind using the form below, or contact us directly.
            </p>

            <div className="relative mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a href={CONTACT.mailtoLink} className="btn-primary w-full px-8 py-4 text-[15px] sm:w-auto">
                <Mail className="h-4.5 w-4.5" />
                Email Us
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={CONTACT.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost w-full px-8 py-4 text-[15px] sm:w-auto"
              >
                <WhatsApp className="h-4.5 w-4.5 text-blue-400" />
                WhatsApp Us
              </a>
            </div>
            <ContactForm />
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
