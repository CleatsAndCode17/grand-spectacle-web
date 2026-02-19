import { useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

const MusicToggle = () => {
  const [playing, setPlaying] = useState(false);

  const toggle = () => {
    setPlaying(!playing);
    // In a real app, you'd control actual audio here
  };

  return (
    <button
      onClick={toggle}
      className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300"
      style={{
        background: playing ? "hsl(var(--crimson) / 0.9)" : "hsl(220 35% 12% / 0.9)",
        border: `1px solid ${playing ? "hsl(var(--crimson-bright) / 0.5)" : "hsl(var(--gold) / 0.3)"}`,
        backdropFilter: "blur(8px)",
        boxShadow: playing ? "var(--shadow-crimson)" : "var(--shadow-card)",
        color: "hsl(var(--gold))",
      }}
      aria-label={playing ? "Pause background music" : "Play background music"}
      title={playing ? "Pause music" : "Play ambient circus music"}
    >
      {playing ? <Volume2 size={18} /> : <VolumeX size={18} />}
    </button>
  );
};

export default MusicToggle;
