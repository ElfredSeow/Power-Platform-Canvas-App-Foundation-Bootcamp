import { useState, useEffect } from "react";

const RaidSplash = ({ onComplete }: { onComplete: () => void }) => {
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // SVG animation takes ~5s, then fade out
    const fadeTimer = setTimeout(() => setFadeOut(true), 5500);
    const doneTimer = setTimeout(() => onComplete(), 6300);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-background transition-opacity duration-700 ${
        fadeOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="w-64 h-28">
        <object
          type="image/svg+xml"
          data="/images/raid-logo.svg"
          className="w-full h-full"
          aria-label="RAiD Logo"
        />
      </div>
      <p
        className="mt-4 text-sm text-muted-foreground tracking-wide"
        style={{
          opacity: 0,
          animation: "fade-in 0.8s ease-out 4s forwards",
        }}
      >
        Powered by RAiD
      </p>
    </div>
  );
};

export default RaidSplash;
