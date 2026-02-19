import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star } from "lucide-react";

const timelineEvents = [
  { year: "1887", title: "The First Act", desc: "Grand Spectacle Circus was founded by Bartholomew Crane with just 12 performers and a dream." },
  { year: "1912", title: "Continental Tour", desc: "Expanded across Europe, performing for royalty and captivating millions under a golden tent." },
  { year: "1948", title: "Post-War Revival", desc: "Rebuilt from the ashes of wartime, introducing daring new acts and spectacular aerial performances." },
  { year: "1976", title: "The Modern Era", desc: "A complete reinvention — contemporary choreography met with centuries of circus tradition." },
  { year: "2001", title: "World Stage", desc: "Performed in 40+ countries, winning international acclaim as the finest circus experience alive." },
  { year: "2024", title: "The Grand Return", desc: "A stunning reimagining for new generations — where wonder is reborn every single night." },
];

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-32 relative overflow-hidden" aria-labelledby="about-heading">
      {/* Background glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full opacity-20"
        style={{ background: "linear-gradient(to bottom, transparent, hsl(var(--gold)), hsl(var(--crimson)), transparent)" }}
        aria-hidden="true"
      />
      <div
        className="absolute top-1/3 -left-32 w-64 h-64 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: "hsl(var(--crimson))" }}
        aria-hidden="true"
      />

      <div className="container mx-auto px-6">
        {/* Section header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-xs tracking-[0.35em] uppercase mb-3" style={{ color: "hsl(var(--gold) / 0.7)" }}>
            Our Legacy
          </p>
          <h2 id="about-heading" className="section-heading font-serif text-4xl md:text-6xl font-bold mb-4">
            A Century of Wonder
          </h2>
          <div className="gold-divider" />
          <p className="font-crimson text-lg md:text-xl italic max-w-3xl mx-auto leading-relaxed" style={{ color: "hsl(var(--foreground) / 0.7)" }}>
            For over 130 years, Grand Spectacle Circus has been the pinnacle of theatrical artistry —
            a living, breathing testament to the boundless power of human imagination.
          </p>
        </motion.div>

        {/* Timeline */}
        <div ref={ref} className="relative max-w-4xl mx-auto">
          {/* Center line */}
          <div
            className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px hidden md:block"
            style={{ background: "linear-gradient(to bottom, transparent, hsl(var(--gold) / 0.3), hsl(var(--crimson) / 0.3), transparent)" }}
            aria-hidden="true"
          />

          {timelineEvents.map((event, i) => {
            const isLeft = i % 2 === 0;
            return (
              <motion.div
                key={event.year}
                className={`flex items-center gap-8 mb-12 ${isLeft ? "md:flex-row" : "md:flex-row-reverse"} flex-col md:flex-row`}
                initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.7 }}
              >
                {/* Content */}
                <div className={`flex-1 ${isLeft ? "md:text-right" : "md:text-left"} text-left`}>
                  <div className="spotlight-card rounded-lg p-6">
                    <div
                      className="text-xs tracking-[0.25em] uppercase mb-1 font-semibold"
                      style={{ color: "hsl(var(--crimson-bright))" }}
                    >
                      {event.year}
                    </div>
                    <h3 className="font-serif text-xl font-bold mb-2" style={{ color: "hsl(var(--gold))" }}>
                      {event.title}
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: "hsl(var(--foreground) / 0.7)" }}>
                      {event.desc}
                    </p>
                  </div>
                </div>

                {/* Center dot */}
                <div className="relative flex-shrink-0 hidden md:flex items-center justify-center" aria-hidden="true">
                  <div
                    className="w-4 h-4 rounded-full border-2 animate-pulse-gold"
                    style={{
                      background: "hsl(var(--gold))",
                      borderColor: "hsl(var(--gold-bright))",
                      boxShadow: "0 0 15px hsl(var(--gold) / 0.5)",
                    }}
                  />
                </div>

                {/* Spacer */}
                <div className="flex-1 hidden md:block" />
              </motion.div>
            );
          })}
        </div>

        {/* Stats */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {[
            { value: "137+", label: "Years of Magic" },
            { value: "2.4M", label: "Guests Annually" },
            { value: "48", label: "Countries Toured" },
            { value: "200+", label: "World-Class Artists" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="spotlight-card rounded-lg p-6 text-center"
            >
              <div className="font-serif text-3xl md:text-4xl font-bold mb-1" style={{ color: "hsl(var(--gold))" }}>
                {stat.value}
              </div>
              <div className="text-xs tracking-widest uppercase" style={{ color: "hsl(var(--foreground) / 0.6)" }}>
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;
