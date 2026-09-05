import { useEffect } from "react";
import { AmbientBackground, CursorGlow } from "./components/AmbientBackground";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import ClientsMarquee from "./components/ClientsMarquee";
import Services from "./components/Services";
import Process from "./components/Process";
import Showcase from "./components/Showcase";
import Portfolio from "./components/Portfolio";
import Benefits from "./components/Benefits";
import Testimonials from "./components/Testimonials";
import Pricing from "./components/Pricing";
import FAQ from "./components/FAQ";
import Founders from "./components/Founders";
import CTABanner from "./components/CTABanner";
import Footer from "./components/Footer";

/**
 * Dreamvate Network — single-page marketing site.
 * Ambient fixed canvas + cursor glow sit behind translucent glass
 * sections; scroll position drives decorative parallax via a CSS var.
 */
export default function App() {
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        document.documentElement.style.setProperty(
          "--scroll-y",
          `${window.scrollY}px`
        );
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-blue-500 focus:px-5 focus:py-2.5 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to content
      </a>
      <div className="noise-overlay" aria-hidden="true" />
      <AmbientBackground />
      <CursorGlow />
      <Nav />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <ClientsMarquee />
        <Services />
        <Process />
        <Showcase />
        <Portfolio />
        <Benefits />
        <Testimonials />
        <Pricing />
        <FAQ />
        <Founders />
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}
