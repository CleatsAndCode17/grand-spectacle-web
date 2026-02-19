import { Star, Ticket, Music2, Flame, Wand2 } from "lucide-react";

const items = [
  "⭐ Grand Spectacle Circus",
  "🎪 Now Performing Nightly",
  "🔥 The Crimson Flame Fire Act",
  "✨ Aurora — Aerial Silks",
  "🎩 Maximilian the Magician",
  "🤸 The Flying Volkov Brothers",
  "🤡 Cosmo & Bella Clown Duo",
  "🎟️ Tickets Available — Book Now",
  "⭐ Grand Spectacle Circus",
  "🎪 Now Performing Nightly",
  "🔥 The Crimson Flame Fire Act",
  "✨ Aurora — Aerial Silks",
  "🎩 Maximilian the Magician",
  "🤸 The Flying Volkov Brothers",
  "🤡 Cosmo & Bella Clown Duo",
  "🎟️ Tickets Available — Book Now",
];

const NowPerformingBanner = () => {
  return (
    <div
      className="relative overflow-hidden py-2.5"
      style={{ background: "linear-gradient(90deg, hsl(var(--crimson)) 0%, hsl(350 90% 35%) 50%, hsl(var(--crimson)) 100%)" }}
      role="marquee"
      aria-label="Now performing announcements"
    >
      <div className="marquee-container">
        <div className="marquee-content text-sm font-semibold tracking-widest uppercase" style={{ color: "hsl(var(--gold-bright))" }}>
          {items.map((item, i) => (
            <span key={i} className="mx-8">{item}</span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NowPerformingBanner;
