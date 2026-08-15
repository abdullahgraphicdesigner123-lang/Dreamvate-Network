import { Container, Reveal } from "./ui";
import Logo from "./Logo";
import { CONTACT } from "../data/clients";
import { Mail, WhatsApp, Facebook, Instagram, ArrowUpRight } from "./Icons";

const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Pricing", href: "#pricing" },
  { label: "Founders", href: "#founders" },
  { label: "Contact", href: "#contact" },
];

const SOCIALS = [
  { label: "Facebook", href: "https://facebook.com/dreamvatenetwork", Icon: Facebook },
  { label: "Instagram", href: "https://instagram.com/dreamvatenetwork", Icon: Instagram },
  { label: "Email", href: CONTACT.mailtoLink, Icon: Mail },
  { label: "WhatsApp", href: CONTACT.whatsappLink, Icon: WhatsApp },
];

/* Ribbon closing — a wide, softly undulating gradient ribbon */
function RibbonClosing() {
  return (
    <section aria-label="Dreamvate promise" className="relative overflow-hidden py-24 sm:py-32">
      <svg
        aria-hidden="true"
        viewBox="0 0 1600 560"
        preserveAspectRatio="none"
        className="pointer-events-none absolute left-1/2 top-1/2 w-[140%] min-w-[1100px] -translate-x-1/2 -translate-y-1/2"
      >
        <defs>
          <linearGradient id="ribbon-a" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#2673EF" stopOpacity="0" />
            <stop offset="0.5" stopColor="#4C93F7" stopOpacity="0.5" />
            <stop offset="1" stopColor="#0B1024" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="ribbon-b" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#0B1024" stopOpacity="0" />
            <stop offset="0.5" stopColor="#2673EF" stopOpacity="0.45" />
            <stop offset="1" stopColor="#C9DDFF" stopOpacity="0" />
          </linearGradient>
          <filter id="ribbon-blur" x="-20%" y="-60%" width="140%" height="220%">
            <feGaussianBlur stdDeviation="26" />
          </filter>
        </defs>
        <g className="ribbon-drift" filter="url(#ribbon-blur)">
          <path
            d="M-80 220 C 200 60, 420 420, 700 250 S 1220 60, 1680 240"
            fill="none"
            stroke="url(#ribbon-a)"
            strokeWidth="130"
            strokeLinecap="round"
            opacity="0.5"
          />
          <path
            d="M-80 340 C 240 200, 460 520, 720 360 S 1260 200, 1680 360"
            fill="none"
            stroke="url(#ribbon-b)"
            strokeWidth="90"
            strokeLinecap="round"
            opacity="0.55"
          />
        </g>
        <path
          d="M-80 220 C 200 60, 420 420, 700 250 S 1220 60, 1680 240"
          fill="none"
          stroke="url(#ribbon-a)"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.65"
        />
      </svg>

      <Container className="relative text-center">
        <Reveal>
          <p className="font-mono text-[12px] uppercase tracking-[0.3em] text-blue-400">
            The Promise
          </p>
          <h2 className="mx-auto mt-5 max-w-4xl font-display text-3xl font-bold leading-[1.12] tracking-[-0.02em] text-snow sm:text-5xl lg:text-[56px]">
            One partner. Every touchpoint.{" "}
            <span className="bg-gradient-to-r from-blue-400 to-ice bg-clip-text text-transparent">
              Real growth.
            </span>
          </h2>
        </Reveal>
      </Container>
    </section>
  );
}

export default function Footer() {
  return (
    <>
      <RibbonClosing />
      <footer className="relative border-t border-white/[0.05] bg-navy-950/70 backdrop-blur-xl">
        <Container className="pt-20 pb-10 sm:pt-24">
          <Reveal>
            <div className="text-center">
              <p className="font-mono text-[12px] font-medium uppercase tracking-[0.3em] text-mist">
                Faisalabad, Pakistan
              </p>
              <h2 className="mt-4 font-display text-4xl font-bold tracking-[-0.02em] text-snow sm:text-6xl">
                LET'S START SOMETHING{" "}
                <span className="bg-gradient-to-r from-blue-400 to-ice bg-clip-text text-transparent">
                  GREAT.
                </span>
              </h2>

              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <a href={CONTACT.mailtoLink} className="btn-primary w-full max-w-xs px-8 py-4 text-[15px] sm:w-auto">
                  <Mail className="h-4.5 w-4.5" />
                  {CONTACT.email}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={CONTACT.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost w-full max-w-xs px-8 py-4 text-[15px] sm:w-auto"
                >
                  <WhatsApp className="h-4.5 w-4.5 text-blue-400" />
                  {CONTACT.whatsappDisplay}
                </a>
              </div>
            </div>
          </Reveal>

          {/* bottom bar */}
          <div className="mt-20 flex flex-col items-center justify-between gap-8 border-t border-white/[0.06] pt-10 lg:flex-row">
            <a href="#top" aria-label="Dreamvate Network — back to top">
              <Logo withWordmark />
            </a>

            <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
              {NAV_LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="trail-link text-[13px] font-medium text-mist transition-colors duration-300 hover:text-snow"
                >
                  {l.label}
                </a>
              ))}
            </nav>

            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-mist/80">
              © {new Date().getFullYear()} Dreamvate Network. All rights reserved.
            </p>
          </div>

          {/* centered social icon row */}
          <div className="mt-10 flex items-center justify-center gap-3.5 pb-4">
            {SOCIALS.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                aria-label={label}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-navy-800/60 text-mist transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-400/50 hover:text-ice hover:shadow-[0_0_22px_rgba(38,115,239,0.5)]"
              >
                <Icon className="h-4.5 w-4.5" />
              </a>
            ))}
          </div>
        </Container>
      </footer>
    </>
  );
}
