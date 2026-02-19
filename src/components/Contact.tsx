import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, ChevronDown, ChevronUp, Send, Check } from "lucide-react";

const faqs = [
  { q: "What is the minimum age for attending?", a: "Grand Spectacle is suitable for all ages! Children under 3 are admitted free. We recommend the evening show for the most spectacular experience." },
  { q: "How long is the show?", a: "The full performance runs approximately 2.5 hours including a 20-minute intermission. Please plan to arrive 30 minutes early." },
  { q: "Is there parking available?", a: "Yes! We offer free parking for 2,000 vehicles adjacent to the Big Top. Accessible parking spaces are located closest to the entrance." },
  { q: "Can I upgrade my ticket on the day?", a: "Subject to availability, upgrades from Standard to VIP or Premium can be arranged at the Box Office up to one hour before showtime." },
  { q: "Are food and beverages available?", a: "We have multiple concession stands offering gourmet food, circus-themed treats, and a full bar for adults. VIP ticket holders enjoy complimentary drinks at their seats." },
  { q: "What is your cancellation policy?", a: "Full refunds are available up to 72 hours before the show. Within 72 hours, tickets are exchangeable for another date (subject to availability)." },
];

const FAQItem = ({ q, a }: { q: string; a: string }) => {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="spotlight-card rounded-lg overflow-hidden"
      style={{ borderColor: open ? "hsl(var(--gold) / 0.3)" : undefined }}
    >
      <button
        className="w-full flex items-center justify-between p-5 text-left transition-colors"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span className="font-semibold text-sm pr-4" style={{ color: "hsl(var(--foreground) / 0.9)" }}>{q}</span>
        {open
          ? <ChevronUp size={18} style={{ color: "hsl(var(--gold))", flexShrink: 0 }} />
          : <ChevronDown size={18} style={{ color: "hsl(var(--gold) / 0.6)", flexShrink: 0 }} />
        }
      </button>
      {open && (
        <div className="px-5 pb-5 text-sm leading-relaxed" style={{ color: "hsl(var(--foreground) / 0.65)" }}>
          {a}
        </div>
      )}
    </div>
  );
};

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-32 relative" aria-labelledby="contact-heading">
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full opacity-5 blur-3xl pointer-events-none"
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
          <p className="text-xs tracking-[0.35em] uppercase mb-3" style={{ color: "hsl(var(--gold) / 0.7)" }}>Get in Touch</p>
          <h2 id="contact-heading" className="section-heading font-serif text-4xl md:text-6xl font-bold mb-4">
            Contact & FAQ
          </h2>
          <div className="gold-divider" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 max-w-5xl mx-auto">
          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="font-serif text-2xl font-bold mb-6" style={{ color: "hsl(var(--gold))" }}>
              Send a Message
            </h3>

            {submitted ? (
              <div
                className="rounded-xl p-8 flex flex-col items-center text-center"
                style={{ background: "hsl(var(--muted))", border: "1px solid hsl(var(--gold) / 0.3)" }}
              >
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center mb-4"
                  style={{ background: "hsl(var(--crimson) / 0.2)", border: "2px solid hsl(var(--crimson-bright))" }}
                >
                  <Check size={24} style={{ color: "hsl(var(--crimson-bright))" }} />
                </div>
                <p className="font-serif text-xl font-bold mb-2" style={{ color: "hsl(var(--gold))" }}>Message Received!</p>
                <p className="text-sm" style={{ color: "hsl(var(--foreground) / 0.65)" }}>
                  Our box office team will respond within 24 hours. We look forward to seeing you under the Big Top!
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4" aria-label="Contact form">
                <div>
                  <label htmlFor="name" className="block text-xs tracking-widest uppercase mb-2" style={{ color: "hsl(var(--foreground) / 0.6)" }}>
                    Full Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-3 rounded text-sm outline-none transition-all"
                    style={{
                      background: "hsl(var(--muted))",
                      border: "1px solid hsl(var(--border))",
                      color: "hsl(var(--foreground))",
                    }}
                    placeholder="Your name"
                    onFocus={(e) => e.target.style.borderColor = "hsl(var(--gold) / 0.6)"}
                    onBlur={(e) => e.target.style.borderColor = "hsl(var(--border))"}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs tracking-widest uppercase mb-2" style={{ color: "hsl(var(--foreground) / 0.6)" }}>
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-3 rounded text-sm outline-none transition-all"
                    style={{
                      background: "hsl(var(--muted))",
                      border: "1px solid hsl(var(--border))",
                      color: "hsl(var(--foreground))",
                    }}
                    placeholder="your@email.com"
                    onFocus={(e) => e.target.style.borderColor = "hsl(var(--gold) / 0.6)"}
                    onBlur={(e) => e.target.style.borderColor = "hsl(var(--border))"}
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-xs tracking-widest uppercase mb-2" style={{ color: "hsl(var(--foreground) / 0.6)" }}>
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-3 rounded text-sm outline-none transition-all resize-none"
                    style={{
                      background: "hsl(var(--muted))",
                      border: "1px solid hsl(var(--border))",
                      color: "hsl(var(--foreground))",
                    }}
                    placeholder="How can we help you?"
                    onFocus={(e) => e.target.style.borderColor = "hsl(var(--gold) / 0.6)"}
                    onBlur={(e) => e.target.style.borderColor = "hsl(var(--border))"}
                  />
                </div>
                <button
                  type="submit"
                  className="btn-crimson flex items-center justify-center gap-2 px-6 py-3 rounded text-sm"
                  style={{ color: "hsl(var(--primary-foreground))" }}
                  aria-label="Submit contact form"
                >
                  <Send size={16} />
                  Send Message
                </button>
              </form>
            )}

            {/* Contact info */}
            <div className="mt-8 flex flex-col gap-4">
              {[
                { icon: Phone, label: "+1 (800) CIRCUS-1" },
                { icon: Mail, label: "boxoffice@grandspectacle.com" },
                { icon: MapPin, label: "Circus Grounds, Central Park, New York City" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-3 text-sm" style={{ color: "hsl(var(--foreground) / 0.65)" }}>
                  <Icon size={16} style={{ color: "hsl(var(--gold) / 0.8)", flexShrink: 0 }} />
                  {label}
                </div>
              ))}
            </div>
          </motion.div>

          {/* FAQ */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="font-serif text-2xl font-bold mb-6" style={{ color: "hsl(var(--gold))" }}>
              Frequently Asked Questions
            </h3>
            <div className="flex flex-col gap-3" role="list" aria-label="Frequently asked questions">
              {faqs.map((faq, i) => (
                <div key={i} role="listitem">
                  <FAQItem q={faq.q} a={faq.a} />
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
