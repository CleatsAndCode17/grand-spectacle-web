import { useEffect, useRef } from "react";

const SpotlightCursor = () => {
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const spotlight = spotlightRef.current;
    if (!spotlight) return;

    const handleMouseMove = (e: MouseEvent) => {
      spotlight.style.left = `${e.clientX}px`;
      spotlight.style.top = `${e.clientY}px`;
      spotlight.style.opacity = "1";
    };

    const handleMouseLeave = () => {
      if (spotlight) spotlight.style.opacity = "0";
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.body.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.body.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <div
      ref={spotlightRef}
      className="pointer-events-none fixed z-50 transition-opacity duration-300"
      style={{
        width: "300px",
        height: "300px",
        borderRadius: "50%",
        transform: "translate(-50%, -50%)",
        background: "radial-gradient(circle, hsl(45 100% 75% / 0.08) 0%, hsl(45 100% 75% / 0.04) 40%, transparent 70%)",
        opacity: 0,
      }}
      aria-hidden="true"
    />
  );
};

export default SpotlightCursor;
