import { useEffect, useRef, useState } from "react";
import { ChevronDown, Ticket, Eye } from "lucide-react";
import { motion } from "framer-motion";
import Countdown from "./Countdown";
import heroCircus from "@/assets/hero-circus.jpg";

// Twinkling stars
const Stars = () => {
  const stars = Array.from({ length: 60 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    delay: Math.random() * 4,
    duration: Math.random() * 3 + 2,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute rounded-full"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            background: "hsl(var(--gold-bright))",
            animation: `twinkle ${star.duration}s ease-in-out ${star.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
};

const Hero = () => {
  const [scrollY, setScrollY] = useState(0);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" ref={heroRef} className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden" aria-label="Hero section">
      {/* Parallax background */}
      <div
        className="absolute inset-0"
        style={{ transform: `translateY(${scrollY * 0.4}px)` }}
        aria-hidden="true"
      >
        <img
          src={heroCircus}
          alt="Grand Spectacle Circus tent under the stars"
          className="w-full h-full object-cover object-center scale-110"
        />
        {/* Dramatic overlay */}
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(180deg, hsl(220 50% 4% / 0.5) 0%, hsl(220 40% 6% / 0.75) 50%, hsl(220 40% 6%) 100%)" }}
        />
        {/* Spotlight effect from top */}
        <div
          className="absolute inset-0"
          style={{ background: "radial-gradient(ellipse 50% 60% at 50% -10%, hsl(45 100% 75% / 0.15) 0%, transparent 60%)" }}
        />
      </div>

      {/* Stars overlay */}
      <Stars />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 flex flex-col items-center text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="mb-6 flex items-center gap-3"
        >
          <div className="h-px w-12" style={{ background: "hsl(var(--gold) / 0.6)" }} />
          <span className="text-xs tracking-[0.35em] uppercase font-medium" style={{ color: "hsl(var(--gold))" }}>
            Est. 1887 · World-Renowned Spectacle
          </span>
          <div className="h-px w-12" style={{ background: "hsl(var(--gold) / 0.6)" }} />
        </motion.div>

        {/* Main heading */}
        <motion.h1
          className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.9 }}
        >
          <span className="block" style={{ color: "hsl(var(--foreground))" }}>Where Magic</span>
          <span
            className="block italic"
            style={{
              background: "var(--gradient-gold)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              filter: "drop-shadow(0 0 30px hsl(43 85% 55% / 0.5))",
            }}
          >
            Meets the Spotlight
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="font-crimson text-xl md:text-2xl italic max-w-2xl mb-10 leading-relaxed"
          style={{ color: "hsl(var(--foreground) / 0.75)" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
        >
          Prepare to be dazzled by the most breathtaking performers, death-defying acrobats,
          and spellbinding illusions the world has ever witnessed.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          className="flex flex-col sm:flex-row items-center gap-4 mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.7 }}
        >
          <button
            onClick={() => handleNavClick("#tickets")}
            className="btn-crimson flex items-center gap-2.5 px-8 py-4 rounded-sm text-base"
            style={{ color: "hsl(var(--primary-foreground))" }}
            aria-label="Buy circus tickets"
          >
            <Ticket size={20} />
            Buy Tickets
          </button>
          <button
            onClick={() => handleNavClick("#shows")}
            className="btn-outline-gold flex items-center gap-2.5 px-8 py-4 rounded-sm text-base"
            aria-label="View all shows"
          >
            <Eye size={20} />
            View Shows
          </button>
        </motion.div>

        {/* Countdown */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.8 }}
        >
          <Countdown />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2" aria-hidden="true">
        <span className="text-xs tracking-widest uppercase" style={{ color: "hsl(var(--gold) / 0.6)" }}>Scroll</span>
        <ChevronDown className="scroll-indicator" style={{ color: "hsl(var(--gold) / 0.6)" }} size={20} />
      </div>
    </section>
  );
};

export default Hero;
