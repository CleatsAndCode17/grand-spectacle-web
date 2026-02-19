import { useState, useEffect } from "react";
import { Menu, X, Ticket } from "lucide-react";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#shows", label: "Shows" },
  { href: "#tickets", label: "Tickets" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contact", label: "Contact" },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-40 transition-all duration-500"
      style={{
        background: isScrolled
          ? "hsl(220 40% 5% / 0.95)"
          : "transparent",
        backdropFilter: isScrolled ? "blur(12px)" : "none",
        borderBottom: isScrolled ? "1px solid hsl(var(--gold) / 0.15)" : "none",
      }}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="container mx-auto px-6 flex items-center justify-between h-20">
        {/* Logo */}
        <button
          onClick={() => handleNavClick("#home")}
          className="flex flex-col items-start group"
          aria-label="Grand Spectacle Circus - Home"
        >
          <span className="font-serif text-xl font-bold leading-none text-glow-gold" style={{ color: "hsl(var(--gold))" }}>
            Grand Spectacle
          </span>
          <span className="text-xs tracking-[0.3em] uppercase font-light" style={{ color: "hsl(var(--foreground) / 0.7)" }}>
            Circus
          </span>
        </button>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className="text-sm tracking-wider uppercase font-medium transition-all duration-300 hover:text-glow-gold relative group"
              style={{ color: "hsl(var(--foreground) / 0.8)" }}
            >
              {link.label}
              <span
                className="absolute -bottom-1 left-0 w-0 h-px transition-all duration-300 group-hover:w-full"
                style={{ background: "hsl(var(--gold))" }}
              />
            </button>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={() => handleNavClick("#tickets")}
            className="btn-crimson flex items-center gap-2 px-5 py-2.5 rounded text-sm"
            style={{ color: "hsl(var(--primary-foreground))" }}
            aria-label="Buy tickets"
          >
            <Ticket size={16} />
            Buy Tickets
          </button>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden p-2 transition-colors"
          style={{ color: "hsl(var(--gold))" }}
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div
          className="md:hidden absolute top-full left-0 right-0 py-6 flex flex-col gap-2"
          style={{
            background: "hsl(220 40% 5% / 0.97)",
            backdropFilter: "blur(12px)",
            borderBottom: "1px solid hsl(var(--gold) / 0.2)",
          }}
        >
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className="px-8 py-3 text-left text-sm tracking-wider uppercase font-medium transition-colors"
              style={{ color: "hsl(var(--foreground) / 0.85)" }}
            >
              {link.label}
            </button>
          ))}
          <div className="px-8 pt-2">
            <button
              onClick={() => handleNavClick("#tickets")}
              className="btn-crimson w-full flex items-center justify-center gap-2 px-5 py-3 rounded text-sm"
              style={{ color: "hsl(var(--primary-foreground))" }}
            >
              <Ticket size={16} />
              Buy Tickets
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
