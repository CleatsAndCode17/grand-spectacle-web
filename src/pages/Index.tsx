import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import NowPerformingBanner from "@/components/NowPerformingBanner";
import About from "@/components/About";
import Performers from "@/components/Performers";
import TicketBooking from "@/components/TicketBooking";
import Gallery from "@/components/Gallery";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SpotlightCursor from "@/components/SpotlightCursor";
import MusicToggle from "@/components/MusicToggle";

const Index = () => {
  return (
    <div className="min-h-screen bg-background" style={{ background: "hsl(var(--midnight))" }}>
      {/* Accessibility skip link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded"
        style={{ background: "hsl(var(--gold))", color: "hsl(var(--midnight))" }}
      >
        Skip to main content
      </a>

      {/* Effects */}
      <SpotlightCursor />
      <MusicToggle />

      {/* Navigation */}
      <Navbar />

      {/* Now Performing Banner - sticky below nav */}
      <div className="fixed top-20 left-0 right-0 z-30">
        <NowPerformingBanner />
      </div>

      {/* Main content */}
      <main id="main-content">
        <Hero />

        {/* Decorative separator */}
        <div
          className="w-full h-px"
          style={{ background: "linear-gradient(90deg, transparent, hsl(var(--gold) / 0.3), hsl(var(--crimson) / 0.3), transparent)" }}
          aria-hidden="true"
        />

        <About />

        <div
          className="w-full h-px"
          style={{ background: "linear-gradient(90deg, transparent, hsl(var(--crimson) / 0.2), hsl(var(--gold) / 0.2), transparent)" }}
          aria-hidden="true"
        />

        <Performers />

        <div
          className="w-full h-px"
          style={{ background: "linear-gradient(90deg, transparent, hsl(var(--gold) / 0.3), transparent)" }}
          aria-hidden="true"
        />

        <TicketBooking />

        <div
          className="w-full h-px"
          style={{ background: "linear-gradient(90deg, transparent, hsl(var(--crimson) / 0.2), hsl(var(--gold) / 0.2), transparent)" }}
          aria-hidden="true"
        />

        <Gallery />

        <div
          className="w-full h-px"
          style={{ background: "linear-gradient(90deg, transparent, hsl(var(--gold) / 0.3), transparent)" }}
          aria-hidden="true"
        />

        <Contact />
      </main>

      <Footer />
    </div>
  );
};

export default Index;
