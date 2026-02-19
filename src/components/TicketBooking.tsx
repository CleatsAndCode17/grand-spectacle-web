import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Ticket, Star, Crown, Gem, Check, X } from "lucide-react";
import confetti from "canvas-confetti";

type Tier = "standard" | "vip" | "premium";

interface TierConfig {
  id: Tier;
  label: string;
  price: number;
  icon: typeof Ticket;
  color: string;
  perks: string[];
  rows: number[];
}

const tiers: TierConfig[] = [
  {
    id: "standard",
    label: "Standard",
    price: 45,
    icon: Ticket,
    color: "hsl(220 25% 45%)",
    perks: ["General seating", "Full show access", "Programme booklet"],
    rows: [7, 8, 9, 10, 11, 12],
  },
  {
    id: "vip",
    label: "VIP",
    price: 95,
    icon: Star,
    color: "hsl(var(--crimson-bright))",
    perks: ["Priority seating", "Complimentary drinks", "Backstage tour invite", "Programme booklet"],
    rows: [4, 5, 6],
  },
  {
    id: "premium",
    label: "Premium",
    price: 165,
    icon: Crown,
    color: "hsl(var(--gold))",
    perks: ["Front-row ringside seats", "Pre-show VIP reception", "Meet & Greet with performers", "Complimentary dining", "Keepsake programme"],
    rows: [1, 2, 3],
  },
];

const COLS = 12;
// Pre-taken seats
const takenSeats = new Set(["1-3", "1-5", "2-7", "3-2", "4-4", "4-8", "5-3", "5-11", "6-1", "6-6", "7-4", "7-9", "8-2", "8-7", "9-5", "10-3", "10-10", "11-8", "12-2", "12-6"]);

const getSeatTier = (row: number): Tier => {
  if (row <= 3) return "premium";
  if (row <= 6) return "vip";
  return "standard";
};

const tierColorMap: Record<Tier, string> = {
  premium: "hsl(var(--gold))",
  vip: "hsl(var(--crimson-bright))",
  standard: "hsl(220 25% 45%)",
};

const TicketBooking = () => {
  const [selectedTier, setSelectedTier] = useState<Tier>("standard");
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [booked, setBooked] = useState(false);
  const [bookingRef, setBookingRef] = useState("");

  const currentTierConfig = tiers.find((t) => t.id === selectedTier)!;

  const toggleSeat = useCallback((seatId: string, row: number) => {
    if (takenSeats.has(seatId)) return;
    const seatTier = getSeatTier(row);
    if (seatTier !== selectedTier) return;

    setSelectedSeats((prev) =>
      prev.includes(seatId)
        ? prev.filter((s) => s !== seatId)
        : prev.length < 8
        ? [...prev, seatId]
        : prev
    );
  }, [selectedTier]);

  const handleTierChange = (tier: Tier) => {
    setSelectedTier(tier);
    setSelectedSeats([]);
  };

  const totalPrice = selectedSeats.length * currentTierConfig.price;

  const handleBook = () => {
    if (!selectedSeats.length) return;
    const ref = "GS-" + Math.random().toString(36).substring(2, 8).toUpperCase();
    setBookingRef(ref);
    setBooked(true);

    // Confetti!
    const end = Date.now() + 3000;
    const colors = ["#C5003A", "#FFB800", "#FFFFFF", "#E8A020"];
    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors,
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors,
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    };
    frame();
  };

  const reset = () => {
    setBooked(false);
    setSelectedSeats([]);
    setBookingRef("");
  };

  return (
    <section id="tickets" className="py-32 relative overflow-hidden" aria-labelledby="tickets-heading">
      <div
        className="absolute top-1/4 left-0 w-80 h-80 rounded-full opacity-5 blur-3xl pointer-events-none"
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
            Secure Your Seat
          </p>
          <h2 id="tickets-heading" className="section-heading font-serif text-4xl md:text-6xl font-bold mb-4">
            Book Your Tickets
          </h2>
          <div className="gold-divider" />
          <p className="font-crimson text-lg italic max-w-xl mx-auto" style={{ color: "hsl(var(--foreground) / 0.7)" }}>
            Choose your experience. Every seat offers a night you'll never forget.
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {booked ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="max-w-lg mx-auto text-center"
            >
              <div className="spotlight-card rounded-2xl p-10">
                <div
                  className="w-20 h-20 rounded-full mx-auto flex items-center justify-center mb-6"
                  style={{ background: "hsl(var(--gold) / 0.15)", border: "2px solid hsl(var(--gold))" }}
                  aria-hidden="true"
                >
                  <Check size={36} style={{ color: "hsl(var(--gold))" }} />
                </div>
                <h3 className="font-serif text-3xl font-bold mb-2" style={{ color: "hsl(var(--gold))" }}>
                  Booking Confirmed!
                </h3>
                <p className="font-crimson text-lg italic mb-6" style={{ color: "hsl(var(--foreground) / 0.7)" }}>
                  Welcome to the Grand Spectacle
                </p>
                <div
                  className="rounded-lg px-6 py-4 mb-6"
                  style={{ background: "hsl(var(--muted))", border: "1px solid hsl(var(--gold) / 0.2)" }}
                >
                  <div className="text-xs tracking-widest uppercase mb-1" style={{ color: "hsl(var(--foreground) / 0.5)" }}>Booking Reference</div>
                  <div className="font-serif text-2xl font-bold" style={{ color: "hsl(var(--gold))" }}>{bookingRef}</div>
                </div>
                <div className="text-sm mb-6 space-y-2" style={{ color: "hsl(var(--foreground) / 0.7)" }}>
                  <p><strong style={{ color: "hsl(var(--foreground) / 0.9)" }}>Tier:</strong> {currentTierConfig.label}</p>
                  <p><strong style={{ color: "hsl(var(--foreground) / 0.9)" }}>Seats:</strong> {selectedSeats.join(", ")}</p>
                  <p><strong style={{ color: "hsl(var(--foreground) / 0.9)" }}>Total:</strong> ${totalPrice}</p>
                </div>
                <button
                  onClick={reset}
                  className="btn-outline-gold px-8 py-3 rounded text-sm"
                  aria-label="Book more tickets"
                >
                  Book More Tickets
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="booking"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-5xl mx-auto"
            >
              {/* Tier selection */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
                {tiers.map((tier) => {
                  const Icon = tier.icon;
                  const isActive = selectedTier === tier.id;
                  return (
                    <button
                      key={tier.id}
                      onClick={() => handleTierChange(tier.id)}
                      className="spotlight-card rounded-xl p-6 text-left transition-all duration-300 focus:outline-none focus-visible:ring-2"
                      style={{
                        borderColor: isActive ? tier.color : undefined,
                        boxShadow: isActive ? `0 0 30px ${tier.color}30` : undefined,
                      }}
                      aria-pressed={isActive}
                      aria-label={`Select ${tier.label} tier at $${tier.price} per ticket`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <Icon size={22} style={{ color: tier.color }} />
                        {isActive && <Check size={16} style={{ color: tier.color }} />}
                      </div>
                      <div className="font-serif text-xl font-bold mb-0.5" style={{ color: tier.color }}>
                        {tier.label}
                      </div>
                      <div className="text-2xl font-bold mb-4" style={{ color: "hsl(var(--foreground))" }}>
                        ${tier.price}
                        <span className="text-sm font-normal" style={{ color: "hsl(var(--foreground) / 0.5)" }}>/person</span>
                      </div>
                      <ul className="space-y-1.5">
                        {tier.perks.map((perk) => (
                          <li key={perk} className="flex items-center gap-2 text-xs" style={{ color: "hsl(var(--foreground) / 0.65)" }}>
                            <div className="w-1 h-1 rounded-full" style={{ background: tier.color }} />
                            {perk}
                          </li>
                        ))}
                      </ul>
                    </button>
                  );
                })}
              </div>

              {/* Seat map */}
              <div className="spotlight-card rounded-xl p-6 md:p-8 mb-6">
                <h3 className="font-serif text-lg font-bold mb-1" style={{ color: "hsl(var(--gold))" }}>
                  Select Your Seats
                </h3>
                <p className="text-xs mb-6" style={{ color: "hsl(var(--foreground) / 0.5)" }}>
                  You can select up to 8 seats. Highlighted seats match your chosen tier.
                </p>

                {/* Stage */}
                <div
                  className="w-3/4 mx-auto rounded-t-full py-3 text-center text-xs tracking-widest uppercase font-semibold mb-8"
                  style={{
                    background: "linear-gradient(to bottom, hsl(var(--gold) / 0.3), hsl(var(--gold) / 0.1))",
                    border: "1px solid hsl(var(--gold) / 0.3)",
                    color: "hsl(var(--gold) / 0.8)",
                  }}
                  aria-label="Stage"
                >
                  Stage
                </div>

                {/* Seats */}
                <div className="flex flex-col gap-1.5" role="group" aria-label="Seat selection grid">
                  {Array.from({ length: 12 }, (_, ri) => {
                    const row = ri + 1;
                    const rowTier = getSeatTier(row);
                    const isCurrentTier = rowTier === selectedTier;
                    return (
                      <div key={row} className="flex items-center gap-2">
                        <span className="text-xs w-5 text-right" style={{ color: "hsl(var(--foreground) / 0.3)" }}>{row}</span>
                        <div className="flex gap-1 flex-wrap">
                          {Array.from({ length: COLS }, (_, ci) => {
                            const seatId = `${row}-${ci + 1}`;
                            const isTaken = takenSeats.has(seatId);
                            const isSelected = selectedSeats.includes(seatId);
                            const tierColor = tierColorMap[rowTier];

                            return (
                              <button
                                key={seatId}
                                onClick={() => toggleSeat(seatId, row)}
                                disabled={isTaken || !isCurrentTier}
                                className="w-6 h-5 rounded-t-sm text-xs transition-all duration-150 focus:outline-none focus-visible:ring-1"
                                style={{
                                  background: isTaken
                                    ? "hsl(220 20% 18%)"
                                    : isSelected
                                    ? tierColor
                                    : isCurrentTier
                                    ? `${tierColor}25`
                                    : "hsl(220 20% 12%)",
                                  border: `1px solid ${
                                    isTaken
                                      ? "hsl(220 20% 22%)"
                                      : isSelected
                                      ? tierColor
                                      : isCurrentTier
                                      ? `${tierColor}50`
                                      : "hsl(220 20% 16%)"
                                  }`,
                                  cursor: isTaken || !isCurrentTier ? "not-allowed" : "pointer",
                                  opacity: isTaken ? 0.4 : !isCurrentTier ? 0.3 : 1,
                                  boxShadow: isSelected ? `0 0 8px ${tierColor}60` : "none",
                                }}
                                aria-label={`Row ${row}, Seat ${ci + 1} - ${isTaken ? "taken" : isSelected ? "selected" : "available"}`}
                                aria-disabled={isTaken || !isCurrentTier}
                              />
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Legend */}
                <div className="flex flex-wrap items-center gap-5 mt-6 pt-5" style={{ borderTop: "1px solid hsl(var(--border))" }}>
                  {[
                    { label: "Available", color: "hsl(var(--crimson-bright))", opacity: 0.3 },
                    { label: "Selected", color: "hsl(var(--gold))", opacity: 1 },
                    { label: "Taken", color: "hsl(220 20% 18%)", opacity: 0.5 },
                  ].map(({ label, color, opacity }) => (
                    <div key={label} className="flex items-center gap-2 text-xs" style={{ color: "hsl(var(--foreground) / 0.6)" }}>
                      <div className="w-5 h-4 rounded-t-sm" style={{ background: color, opacity, border: `1px solid ${color}` }} aria-hidden="true" />
                      {label}
                    </div>
                  ))}
                  <div className="ml-auto flex items-center gap-3">
                    {tiers.map((t) => (
                      <div key={t.id} className="flex items-center gap-1.5 text-xs" style={{ color: t.color }}>
                        <div className="w-3 h-3 rounded" style={{ background: t.color }} aria-hidden="true" />
                        {t.label}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Summary & CTA */}
              <div className="flex flex-col md:flex-row items-center justify-between gap-4 spotlight-card rounded-xl p-6">
                <div>
                  <div className="text-xs tracking-widest uppercase mb-1" style={{ color: "hsl(var(--foreground) / 0.5)" }}>
                    Order Summary
                  </div>
                  <div className="font-serif text-lg" style={{ color: "hsl(var(--foreground) / 0.85)" }}>
                    {selectedSeats.length > 0 ? (
                      <>
                        <span style={{ color: "hsl(var(--gold))" }}>{selectedSeats.length}</span> seat{selectedSeats.length > 1 ? "s" : ""} ×{" "}
                        <span style={{ color: "hsl(var(--gold))" }}>${currentTierConfig.price}</span> {currentTierConfig.label}
                      </>
                    ) : (
                      <span style={{ color: "hsl(var(--foreground) / 0.4)" }}>No seats selected</span>
                    )}
                  </div>
                  {selectedSeats.length > 0 && (
                    <div className="font-serif text-2xl font-bold" style={{ color: "hsl(var(--gold))" }}>
                      Total: ${totalPrice}
                    </div>
                  )}
                </div>
                <button
                  onClick={handleBook}
                  disabled={selectedSeats.length === 0}
                  className="btn-gold flex items-center gap-2.5 px-8 py-4 rounded text-sm disabled:opacity-40 disabled:cursor-not-allowed"
                  style={{ color: selectedSeats.length > 0 ? "hsl(var(--secondary-foreground))" : undefined }}
                  aria-label={selectedSeats.length > 0 ? `Confirm booking for ${selectedSeats.length} seat(s) totaling $${totalPrice}` : "Select seats to continue"}
                >
                  <Ticket size={18} />
                  {selectedSeats.length > 0 ? `Confirm Booking — $${totalPrice}` : "Select Seats First"}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default TicketBooking;
