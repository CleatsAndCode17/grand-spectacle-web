import { useState, useEffect } from "react";
import { Clock } from "lucide-react";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const Countdown = () => {
  const targetDate = new Date();
  targetDate.setDate(targetDate.getDate() + 14);
  targetDate.setHours(20, 0, 0, 0);

  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calculate = () => {
      const diff = targetDate.getTime() - Date.now();
      if (diff <= 0) return;
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
      });
    };
    calculate();
    const id = setInterval(calculate, 1000);
    return () => clearInterval(id);
  }, []);

  const units = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Mins", value: timeLeft.minutes },
    { label: "Secs", value: timeLeft.seconds },
  ];

  return (
    <div className="flex flex-col items-center gap-4" role="timer" aria-label="Countdown to next show">
      <div className="flex items-center gap-2 text-xs tracking-[0.25em] uppercase" style={{ color: "hsl(var(--gold) / 0.8)" }}>
        <Clock size={14} />
        <span>Next Show In</span>
      </div>
      <div className="flex items-center gap-3">
        {units.map((unit, i) => (
          <div key={unit.label} className="flex items-center gap-3">
            <div className="flex flex-col items-center">
              <div
                className="flex items-center justify-center w-16 h-16 rounded font-serif text-2xl font-bold"
                style={{
                  background: "hsl(220 35% 10% / 0.8)",
                  border: "1px solid hsl(var(--gold) / 0.3)",
                  color: "hsl(var(--gold))",
                  boxShadow: "0 0 20px hsl(var(--gold) / 0.1)",
                }}
              >
                {String(unit.value).padStart(2, "0")}
              </div>
              <span className="text-xs tracking-widest uppercase mt-1.5" style={{ color: "hsl(var(--foreground) / 0.5)" }}>
                {unit.label}
              </span>
            </div>
            {i < units.length - 1 && (
              <span className="text-2xl font-bold mb-5 animate-pulse-gold" style={{ color: "hsl(var(--gold))" }}>:</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Countdown;
