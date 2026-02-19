import { Facebook, Instagram, Twitter, Youtube, Star } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const handleNav = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      className="relative pt-20 pb-10 overflow-hidden"
      style={{ borderTop: "1px solid hsl(var(--gold) / 0.15)" }}
      role="contentinfo"
      aria-label="Site footer"
    >
      {/* Glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px"
        style={{ background: "linear-gradient(90deg, transparent, hsl(var(--gold) / 0.4), transparent)" }}
        aria-hidden="true"
      />

      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="mb-4">
              <h2 className="font-serif text-2xl font-bold" style={{ color: "hsl(var(--gold))" }}>Grand Spectacle</h2>
              <p className="text-xs tracking-[0.3em] uppercase" style={{ color: "hsl(var(--foreground) / 0.5)" }}>Circus · Est. 1887</p>
            </div>
            <p className="text-sm leading-relaxed max-w-sm mb-6" style={{ color: "hsl(var(--foreground) / 0.6)" }}>
              The world's most celebrated circus experience. Performing nightly under the Big Top — come witness the impossible made beautiful.
            </p>
            {/* Stars */}
            <div className="flex items-center gap-1 mb-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={16} fill="hsl(var(--gold))" style={{ color: "hsl(var(--gold))" }} />
              ))}
              <span className="text-xs ml-2" style={{ color: "hsl(var(--foreground) / 0.5)" }}>Rated 5/5 by 50,000+ guests</span>
            </div>
            {/* Social */}
            <div className="flex items-center gap-3">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded flex items-center justify-center transition-all hover:scale-110"
                  style={{
                    background: "hsl(var(--muted))",
                    border: "1px solid hsl(var(--border))",
                    color: "hsl(var(--foreground) / 0.7)",
                  }}
                  aria-label={`Follow us on social media`}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.color = "hsl(var(--gold))";
                    (e.currentTarget as HTMLAnchorElement).style.borderColor = "hsl(var(--gold) / 0.4)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.color = "hsl(var(--foreground) / 0.7)";
                    (e.currentTarget as HTMLAnchorElement).style.borderColor = "hsl(var(--border))";
                  }}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-base font-bold mb-4" style={{ color: "hsl(var(--gold) / 0.9)" }}>Quick Links</h3>
            <div className="flex flex-col gap-2.5">
              {[
                { label: "Home", href: "#home" },
                { label: "About Us", href: "#about" },
                { label: "Shows & Performers", href: "#shows" },
                { label: "Buy Tickets", href: "#tickets" },
                { label: "Gallery", href: "#gallery" },
                { label: "Contact", href: "#contact" },
              ].map(({ label, href }) => (
                <button
                  key={label}
                  onClick={() => handleNav(href)}
                  className="text-left text-sm transition-colors hover:text-gold"
                  style={{ color: "hsl(var(--foreground) / 0.55)" }}
                  onMouseEnter={(e) => (e.currentTarget as HTMLButtonElement).style.color = "hsl(var(--gold))"}
                  onMouseLeave={(e) => (e.currentTarget as HTMLButtonElement).style.color = "hsl(var(--foreground) / 0.55)"}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Show Times */}
          <div>
            <h3 className="font-serif text-base font-bold mb-4" style={{ color: "hsl(var(--gold) / 0.9)" }}>Show Times</h3>
            <div className="flex flex-col gap-3 text-sm" style={{ color: "hsl(var(--foreground) / 0.55)" }}>
              {[
                { day: "Mon – Thu", time: "7:30 PM" },
                { day: "Friday", time: "7:30 PM & 10:00 PM" },
                { day: "Saturday", time: "2:00 PM, 5:30 PM & 9:00 PM" },
                { day: "Sunday", time: "1:00 PM & 5:00 PM" },
              ].map(({ day, time }) => (
                <div key={day}>
                  <div className="font-medium" style={{ color: "hsl(var(--foreground) / 0.8)" }}>{day}</div>
                  <div style={{ color: "hsl(var(--crimson-bright))" }}>{time}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs"
          style={{ borderTop: "1px solid hsl(var(--border))", color: "hsl(var(--foreground) / 0.4)" }}
        >
          <p>© {currentYear} Grand Spectacle Circus. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:opacity-80 transition-opacity">Privacy Policy</a>
            <a href="#" className="hover:opacity-80 transition-opacity">Terms of Service</a>
            <a href="#" className="hover:opacity-80 transition-opacity">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
