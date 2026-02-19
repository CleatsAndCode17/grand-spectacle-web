import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import gallery6 from "@/assets/gallery-6.jpg";

const images = [
  { src: gallery1, alt: "Trapeze artists silhouetted against golden light", caption: "The Flying Acts" },
  { src: gallery2, alt: "Grand circus interior with full audience", caption: "A Full House" },
  { src: gallery3, alt: "Spectacular circus finale with confetti", caption: "The Grand Finale" },
  { src: gallery4, alt: "Ornate gold-framed circus curtain", caption: "Behind the Curtain" },
  { src: gallery5, alt: "Contortionist performer on circus stage", caption: "Defying Limits" },
  { src: gallery6, alt: "Fire juggler in red costume", caption: "The Fire Juggler" },
];

const Gallery = () => {
  const [lightboxImg, setLightboxImg] = useState<(typeof images)[number] | null>(null);

  return (
    <section id="gallery" className="py-32 relative" aria-labelledby="gallery-heading">
      <div
        className="absolute top-1/4 right-0 w-80 h-80 rounded-full opacity-5 blur-3xl pointer-events-none"
        style={{ background: "hsl(var(--crimson))" }}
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
            Visual Spectacle
          </p>
          <h2 id="gallery-heading" className="section-heading font-serif text-4xl md:text-6xl font-bold mb-4">
            Gallery
          </h2>
          <div className="gold-divider" />
          <p className="font-crimson text-lg italic max-w-xl mx-auto" style={{ color: "hsl(var(--foreground) / 0.7)" }}>
            A glimpse into the world of wonder that awaits you every night under the Big Top.
          </p>
        </motion.div>

        {/* Masonry grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {images.map((img, i) => (
            <motion.div
              key={i}
              className="break-inside-avoid spotlight-card rounded-xl overflow-hidden cursor-pointer group relative"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              onClick={() => setLightboxImg(img)}
              role="button"
              tabIndex={0}
              aria-label={`View full size: ${img.caption}`}
              onKeyDown={(e) => e.key === "Enter" && setLightboxImg(img)}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              {/* Overlay */}
              <div
                className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: "hsl(220 40% 6% / 0.6)", backdropFilter: "blur(2px)" }}
              >
                <ZoomIn size={32} style={{ color: "hsl(var(--gold))" }} />
                <p className="font-serif text-sm mt-2" style={{ color: "hsl(var(--gold))" }}>{img.caption}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxImg && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImg(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`Viewing: ${lightboxImg.caption}`}
          >
            <div className="absolute inset-0" style={{ background: "hsl(220 40% 3% / 0.95)" }} />
            <motion.div
              className="relative max-w-4xl w-full"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="absolute -top-12 right-0 flex items-center gap-2 text-sm transition-opacity hover:opacity-70"
                style={{ color: "hsl(var(--foreground) / 0.8)" }}
                onClick={() => setLightboxImg(null)}
                aria-label="Close lightbox"
              >
                <X size={18} /> Close
              </button>
              <img
                src={lightboxImg.src}
                alt={lightboxImg.alt}
                className="w-full rounded-xl"
                style={{ border: "1px solid hsl(var(--gold) / 0.2)" }}
              />
              <p
                className="font-serif text-center mt-4 italic"
                style={{ color: "hsl(var(--gold) / 0.8)" }}
              >
                {lightboxImg.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
