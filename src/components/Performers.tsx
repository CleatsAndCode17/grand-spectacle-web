import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Star, Clock, Users } from "lucide-react";
import performerAcrobat from "@/assets/performer-acrobat.jpg";
import performerFire from "@/assets/performer-fire.jpg";
import performerAerial from "@/assets/performer-aerial.jpg";
import performerMagician from "@/assets/performer-magician.jpg";
import performerClown from "@/assets/performer-clown.jpg";

interface Performer {
  id: string;
  name: string;
  title: string;
  category: string;
  image: string;
  description: string;
  details: string;
  duration: string;
  rating: number;
  ageGroup: string;
}

const performers: Performer[] = [
  {
    id: "acrobat",
    name: "The Flying Volkov Brothers",
    title: "Master Acrobats",
    category: "Acrobatics",
    image: performerAcrobat,
    description: "Death-defying aerial acrobatics performed at breathtaking heights",
    details: "A family troupe of five brothers from Kyiv, the Volkovs have been performing their gravity-defying human pyramid and triple somersault acts for over two decades. Their precision and athleticism have earned them three world championship titles.",
    duration: "25 min",
    rating: 5,
    ageGroup: "All Ages",
  },
  {
    id: "fire",
    name: "The Crimson Flame",
    title: "Fire Performance Extraordinaire",
    category: "Fire Arts",
    image: performerFire,
    description: "A scorching display of fire manipulation that will leave you breathless",
    details: "Featuring Dante, a fire performer who trained under masters in Morocco and Japan, the Crimson Flame act involves fire breathing, fire poi, and a stunning finale where Dante walks through a wall of flames. Safety protocols are of the highest standard.",
    duration: "20 min",
    rating: 5,
    ageGroup: "All Ages",
  },
  {
    id: "aerial",
    name: "Aurora",
    title: "Aerial Silks Artiste",
    category: "Aerial Arts",
    image: performerAerial,
    description: "Ethereal silk aerial choreography suspended 40 feet above the ground",
    details: "Aurora trained at the National Circus School of Montreal before becoming one of the most celebrated aerialists in the world. Her silk acts weave together contemporary dance and classical circus technique into something truly otherworldly.",
    duration: "18 min",
    rating: 5,
    ageGroup: "All Ages",
  },
  {
    id: "magician",
    name: "Maximilian the Magnificent",
    title: "Grand Illusionist",
    category: "Magic & Illusion",
    image: performerMagician,
    description: "Jaw-dropping illusions that will make you question the very nature of reality",
    details: "With a career spanning 30 years and performances for heads of state and royalty, Maximilian is widely regarded as the finest stage illusionist of his generation. His signature act — making an elephant vanish from a lit stage — remains unexplained.",
    duration: "30 min",
    rating: 5,
    ageGroup: "All Ages",
  },
  {
    id: "clown",
    name: "Cosmo & Bella",
    title: "The Comedy Duo",
    category: "Comedy & Clowning",
    image: performerClown,
    description: "Hilarious slapstick and audience participation that guarantees non-stop laughter",
    details: "The most beloved clown duo in modern circus, Cosmo & Bella bring their own unique brand of physical comedy, linguistic wit, and heartwarming moments to every performance. Their act transitions seamlessly from laugh-out-loud slapstick to touching moments of connection.",
    duration: "15 min",
    rating: 4.8,
    ageGroup: "All Ages",
  },
];

const categoryColors: Record<string, string> = {
  "Acrobatics": "hsl(var(--crimson-bright))",
  "Fire Arts": "hsl(30 95% 55%)",
  "Aerial Arts": "hsl(260 70% 65%)",
  "Magic & Illusion": "hsl(200 80% 55%)",
  "Comedy & Clowning": "hsl(var(--gold))",
};

const PerformerModal = ({ performer, onClose }: { performer: Performer; onClose: () => void }) => (
  <motion.div
    className="fixed inset-0 z-50 flex items-center justify-center p-4"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    onClick={onClose}
    role="dialog"
    aria-modal="true"
    aria-labelledby="performer-name"
  >
    <div className="absolute inset-0" style={{ background: "hsl(220 40% 4% / 0.9)", backdropFilter: "blur(8px)" }} />
    <motion.div
      className="relative max-w-2xl w-full rounded-xl overflow-hidden"
      style={{ background: "var(--gradient-card)", border: "1px solid hsl(var(--gold) / 0.2)", boxShadow: "var(--shadow-deep)" }}
      initial={{ scale: 0.9, y: 20 }}
      animate={{ scale: 1, y: 0 }}
      exit={{ scale: 0.9, y: 20 }}
      onClick={(e) => e.stopPropagation()}
    >
      {/* Image */}
      <div className="relative h-64 overflow-hidden">
        <img src={performer.image} alt={performer.name} className="w-full h-full object-cover object-top" />
        <div className="absolute inset-0 performer-overlay" />
        <button
          className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center transition-colors"
          style={{ background: "hsl(220 35% 10% / 0.8)", color: "hsl(var(--foreground))" }}
          onClick={onClose}
          aria-label="Close performer details"
        >
          <X size={16} />
        </button>
        <span
          className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase"
          style={{ background: "hsl(220 40% 6% / 0.8)", color: categoryColors[performer.category] }}
        >
          {performer.category}
        </span>
      </div>

      {/* Content */}
      <div className="p-8">
        <h3 id="performer-name" className="font-serif text-2xl font-bold mb-1" style={{ color: "hsl(var(--gold))" }}>
          {performer.name}
        </h3>
        <p className="text-sm mb-4" style={{ color: "hsl(var(--foreground) / 0.6)" }}>{performer.title}</p>

        {/* Meta */}
        <div className="flex items-center gap-6 mb-5">
          <div className="flex items-center gap-1.5 text-sm" style={{ color: "hsl(var(--foreground) / 0.7)" }}>
            <Clock size={14} />
            {performer.duration}
          </div>
          <div className="flex items-center gap-1.5 text-sm" style={{ color: "hsl(var(--foreground) / 0.7)" }}>
            <Users size={14} />
            {performer.ageGroup}
          </div>
          <div className="flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                size={12}
                fill={i < Math.floor(performer.rating) ? "hsl(var(--gold))" : "none"}
                style={{ color: "hsl(var(--gold))" }}
              />
            ))}
            <span className="text-xs ml-1" style={{ color: "hsl(var(--foreground) / 0.6)" }}>{performer.rating}</span>
          </div>
        </div>

        <p className="text-sm leading-relaxed" style={{ color: "hsl(var(--foreground) / 0.75)" }}>
          {performer.details}
        </p>

        <button
          className="btn-crimson w-full mt-6 py-3 rounded text-sm"
          style={{ color: "hsl(var(--primary-foreground))" }}
          onClick={() => {
            onClose();
            document.querySelector("#tickets")?.scrollIntoView({ behavior: "smooth" });
          }}
          aria-label={`Book tickets to see ${performer.name}`}
        >
          Book Tickets for This Show
        </button>
      </div>
    </motion.div>
  </motion.div>
);

const Performers = () => {
  const [selected, setSelected] = useState<Performer | null>(null);

  return (
    <section id="shows" className="py-32 relative" aria-labelledby="shows-heading">
      {/* Spotlight bg */}
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-5 blur-3xl pointer-events-none"
        style={{ background: "hsl(var(--gold))" }}
        aria-hidden="true"
      />

      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-xs tracking-[0.35em] uppercase mb-3" style={{ color: "hsl(var(--gold) / 0.7)" }}>
            On Stage Tonight
          </p>
          <h2 id="shows-heading" className="section-heading font-serif text-4xl md:text-6xl font-bold mb-4">
            Meet the Performers
          </h2>
          <div className="gold-divider" />
          <p className="font-crimson text-lg italic max-w-2xl mx-auto" style={{ color: "hsl(var(--foreground) / 0.7)" }}>
            Each act a world unto itself — click to discover the story behind every spectacular performance.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {performers.map((performer, i) => (
            <motion.div
              key={performer.id}
              className="spotlight-card rounded-xl overflow-hidden cursor-pointer group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              onClick={() => setSelected(performer)}
              role="button"
              tabIndex={0}
              aria-label={`View details for ${performer.name}`}
              onKeyDown={(e) => e.key === "Enter" && setSelected(performer)}
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={performer.image}
                  alt={performer.name}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 performer-overlay" />
                <span
                  className="absolute top-4 left-4 px-2.5 py-1 rounded-full text-xs font-semibold tracking-wider uppercase"
                  style={{ background: "hsl(220 40% 6% / 0.85)", color: categoryColors[performer.category] }}
                >
                  {performer.category}
                </span>
              </div>

              {/* Info */}
              <div className="p-5">
                <h3 className="font-serif text-lg font-bold mb-0.5" style={{ color: "hsl(var(--gold))" }}>
                  {performer.name}
                </h3>
                <p className="text-xs mb-3" style={{ color: "hsl(var(--foreground) / 0.55)" }}>{performer.title}</p>
                <p className="text-sm leading-relaxed line-clamp-2" style={{ color: "hsl(var(--foreground) / 0.7)" }}>
                  {performer.description}
                </p>
                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star key={j} size={11} fill={j < Math.floor(performer.rating) ? "hsl(var(--gold))" : "none"} style={{ color: "hsl(var(--gold))" }} />
                    ))}
                  </div>
                  <span className="text-xs font-medium" style={{ color: "hsl(var(--crimson-bright))" }}>
                    {performer.duration} · {performer.ageGroup}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <PerformerModal performer={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Performers;
