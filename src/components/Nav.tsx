import { useEffect, useRef, useState } from "react";
import Logo from "./Logo";
import { cx } from "./ui";
import { ArrowUpRight, Close } from "./Icons";

const LINKS = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Pricing", href: "#pricing" },
  { label: "Founders", href: "#founders" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => { if (desktop.matches) setOpen(false); };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-5 sm:px-5">
      <nav
        aria-label="Primary"
        className={cx(
          "mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-full py-2.5 pl-4 pr-2.5 transition-all duration-500 sm:pl-6",
          scrolled || open ? "glass-nav-solid" : "glass-nav"
        )}
      >
        <a href="#top" className="shrink-0" aria-label="Dreamvate Network — back to top">
          <Logo withWordmark />
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="trail-link text-sm font-medium text-mist transition-colors duration-300 hover:text-snow"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          <a href="#contact" className="btn-primary hidden px-5 py-2.5 text-sm sm:inline-flex">
            Start a Project
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <button
            ref={menuButton}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="glass flex h-11 w-11 items-center justify-center rounded-full text-snow transition-colors hover:border-blue-400/40 lg:hidden"
          >
            {open ? (
              <Close className="h-4.5 w-4.5" />
            ) : (
              <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h10" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile panel */}
      <div
        id="mobile-menu"
        inert={!open}
        aria-hidden={!open}
        className={cx(
          "mx-auto mt-2 max-w-6xl overflow-hidden rounded-3xl transition-all duration-500 lg:hidden",
          open ? "glass-nav-solid max-h-[420px] opacity-100" : "pointer-events-none max-h-0 opacity-0"
        )}
      >
        <div className="flex flex-col gap-1 p-4">
          {LINKS.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-2xl px-4 py-3 font-display text-lg font-medium text-snow transition-colors hover:bg-navy-800"
              style={{ transitionDelay: `${i * 30}ms` }}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="btn-primary mt-2 px-5 py-3.5 text-sm"
          >
            Start a Project
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </header>
  );
}
