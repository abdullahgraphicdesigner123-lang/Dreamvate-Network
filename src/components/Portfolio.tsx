import { useEffect, useMemo, useState } from "react";
import { CLIENTS, CATEGORY_FILTERS, type Category, type Client } from "../data/clients";
import { Section, Container, SectionHeading, Reveal, ClientVisual, cx } from "./ui";
import { ArrowLeft, ArrowRight, Close, ArrowUpRight } from "./Icons";

/* ------------------------------------------------------------------ */
/* Lightbox slide — real image or a deterministic "asset" mock slide   */
/* ------------------------------------------------------------------ */

function SlideContent({ client, slide }: { client: Client; slide: number }) {
  if (slide === 0) {
    return (
      <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/10]">
        <ClientVisual client={client} eager />
      </div>
    );
  }

  if (slide === 1) {
    // Social post mock slide
    return (
      <div
        className="relative flex aspect-[4/3] w-full flex-col justify-between overflow-hidden p-6 sm:aspect-[16/10] sm:p-10"
        style={{ background: `linear-gradient(140deg, ${client.palette[0]}, #0b1024 60%, ${client.palette[1]})` }}
      >
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-blue-400 font-display text-xs font-bold text-white">
            {client.initials}
          </span>
          <span>
            <span className="block font-display text-sm font-semibold text-snow">{client.name}</span>
            <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-ice/70">Sponsored · {client.industry}</span>
          </span>
        </div>
        <span className="font-display text-4xl font-bold text-snow/95 sm:text-5xl">
          “Made to <span className="text-ice">stop the scroll.</span>”
        </span>
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ice/70">View Insights</span>
          <span className="rounded-full bg-blue-500/30 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-ice">
            Meta · Google
          </span>
        </div>
      </div>
    );
  }

  // Brand board mock slide
  return (
    <div
      className="relative flex aspect-[4/3] w-full flex-col items-center justify-center gap-6 overflow-hidden p-6 sm:aspect-[16/10] sm:p-10"
      style={{ background: "linear-gradient(150deg, #0b1024 0%, #121a33 70%, #1a2a5c 100%)" }}
    >
      <span className="font-display text-6xl font-bold text-transparent sm:text-7xl" style={{ WebkitTextStroke: "1.5px rgba(201,221,255,0.45)" }}>
        {client.initials}
      </span>
      <div className="flex gap-3" aria-hidden="true">
        {[client.palette[0], "#2673EF", "#4C93F7", client.palette[1], "#C9DDFF"].map((c) => (
          <span key={c} className="h-9 w-9 rounded-full border border-white/10" style={{ background: c }} />
        ))}
      </div>
      <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-mist">
        {client.name} — Brand Identity System
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Portfolio grid + lightbox                                           */
/* ------------------------------------------------------------------ */

const spanClass = (c: Client) =>
  c.span === "tall"
    ? "h-64 sm:col-span-2 lg:col-span-2 lg:row-span-2 lg:h-[528px]"
    : c.span === "wide"
      ? "h-64 sm:col-span-2 lg:col-span-2"
      : "h-64";

export default function Portfolio() {
  const [filter, setFilter] = useState<"All" | Category>("All");
  const [openClient, setOpenClient] = useState<Client | null>(null);
  const [slide, setSlide] = useState(0);
  const [swipeX, setSwipeX] = useState<number | null>(null);

  const filtered = useMemo(
    () => (filter === "All" ? CLIENTS : CLIENTS.filter((c) => c.category === filter)),
    [filter]
  );

  const openIndex = openClient ? CLIENTS.indexOf(openClient) : -1;

  const goTo = (delta: number) => {
    if (openIndex === -1) return;
    const next = (openIndex + delta + CLIENTS.length) % CLIENTS.length;
    setOpenClient(CLIENTS[next]);
    setSlide(0);
  };

  useEffect(() => {
    if (!openClient) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenClient(null);
      } else if (e.key === "ArrowRight") {
        goTo(1);
      } else if (e.key === "ArrowLeft") {
        goTo(-1);
      }
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openClient, openIndex]);

  return (
    <Section ariaLabel="Portfolio case studies">
      <Container className="py-24 sm:py-32">
        <SectionHeading
          eyebrow="Case Studies"
          title={
            <>
              A Closer Look at <span className="bg-gradient-to-r from-blue-400 to-ice bg-clip-text text-transparent">the Work.</span>
            </>
          }
          sub="Filter by discipline and tap any project to walk through its full asset set."
        />

        {/* filter bar */}
        <Reveal>
          <div
            role="group"
            aria-label="Filter projects by category"
            className="mb-10 flex flex-wrap items-center justify-center gap-2.5"
          >
            {CATEGORY_FILTERS.map((f) => {
              const active = filter === f;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  aria-pressed={active}
                  className={cx(
                    "rounded-full px-5 py-2.5 font-mono text-[12px] uppercase tracking-[0.14em] transition-all duration-300",
                    active
                      ? "bg-gradient-to-r from-blue-500 to-blue-400 text-white shadow-[0_8px_24px_-8px_rgba(38,115,239,0.7)]"
                      : "glass glass-hover text-mist hover:text-snow"
                  )}
                >
                  {f}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* bento grid */}
        <div
          key={filter}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:grid-flow-dense"
        >
          {filtered.map((client, i) => (
            <Reveal key={client.slug} delay={(i % 4) * 80} className={spanClass(client)}>
              <button
                type="button"
                onClick={() => {
                  setOpenClient(client);
                  setSlide(0);
                }}
                aria-label={`View ${client.name} project — ${client.category}`}
                className="group relative block h-full w-full overflow-hidden rounded-2xl border border-white/10 glass-card glass-card-hover text-left transition-colors duration-500 focus-visible:border-blue-400/60"
              >
                <ClientVisual client={client} className="absolute inset-0" />
                {/* overlay */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-navy-950/95 via-navy-950/25 to-transparent transition-opacity duration-500 group-hover:opacity-90"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-4 top-4 flex h-10 w-10 translate-y-1 items-center justify-center rounded-full border border-white/15 bg-navy-950/50 text-ice opacity-0 backdrop-blur-md transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </span>
                <span className="absolute inset-x-0 bottom-0 flex flex-col gap-1.5 p-5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-blue-400">
                    {client.category}
                  </span>
                  <span className="font-display text-lg font-bold tracking-[-0.01em] text-snow">
                    {client.name}
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </Container>

      {/* lightbox */}
      {openClient && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${openClient.name} project assets`}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-navy-950/85 p-4 backdrop-blur-xl sm:p-8"
          onClick={() => setOpenClient(null)}
        >
          <div
            className="glass-nav-solid relative w-full max-w-4xl overflow-hidden rounded-3xl"
            onClick={(e) => e.stopPropagation()}
            onPointerDown={(e) => setSwipeX(e.clientX)}
            onPointerUp={(e) => {
              if (swipeX === null) return;
              const dx = e.clientX - swipeX;
              if (dx > 56) setSlide((s) => Math.max(0, s - 1));
              else if (dx < -56) setSlide((s) => Math.min(2, s + 1));
              setSwipeX(null);
            }}
          >
            <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] px-5 py-4">
              <div className="min-w-0">
                <p className="truncate font-display text-[15px] font-bold text-snow">{openClient.name}</p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.22em] text-mist">
                  {openClient.tag} · Slide {slide + 1}/3
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSlide((s) => Math.max(0, s - 1))}
                  disabled={slide === 0}
                  aria-label="Previous slide"
                  className="glass flex h-10 w-10 items-center justify-center rounded-full text-snow transition hover:border-blue-400/50 disabled:opacity-30"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setSlide((s) => Math.min(2, s + 1))}
                  disabled={slide === 2}
                  aria-label="Next slide"
                  className="glass flex h-10 w-10 items-center justify-center rounded-full text-snow transition hover:border-blue-400/50 disabled:opacity-30"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setOpenClient(null)}
                  aria-label="Close lightbox"
                  autoFocus
                  className="glass flex h-10 w-10 items-center justify-center rounded-full text-snow transition hover:border-blue-400/50"
                >
                  <Close className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="p-4 sm:p-6">
              <div className="overflow-hidden rounded-2xl border border-white/[0.07]">
                <SlideContent client={openClient} slide={slide} />
              </div>

              {/* dots */}
              <div className="mt-5 flex items-center justify-between">
                <div className="flex items-center gap-2" role="tablist" aria-label="Slides">
                  {[0, 1, 2].map((i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setSlide(i)}
                      aria-label={`Go to slide ${i + 1}`}
                      aria-current={slide === i}
                      className={cx(
                        "h-2 rounded-full transition-all duration-400",
                        slide === i ? "w-7 bg-blue-400 shadow-[0_0_10px_rgba(76,147,247,0.8)]" : "w-2 bg-white/20 hover:bg-white/40"
                      )}
                    />
                  ))}
                </div>
                <div className="hidden items-center gap-2 sm:flex">
                  <button
                    type="button"
                    onClick={() => goTo(-1)}
                    aria-label="Previous client"
                    className="font-mono text-[11px] uppercase tracking-[0.18em] text-mist transition hover:text-ice"
                  >
                    ← Prev Client
                  </button>
                  <span className="h-3 w-px bg-white/15" aria-hidden="true" />
                  <button
                    type="button"
                    onClick={() => goTo(1)}
                    aria-label="Next client"
                    className="font-mono text-[11px] uppercase tracking-[0.18em] text-mist transition hover:text-ice"
                  >
                    Next Client →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </Section>
  );
}
