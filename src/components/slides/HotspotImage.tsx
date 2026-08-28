import { useState } from "react";
import { Hotspot } from "@/types/slides";
import { cn } from "@/lib/utils";

interface HotspotImageProps {
  imagePlaceholder: string;
  imageSrc?: string;
  hotspots: Hotspot[];
  alt: string;
}

const HotspotImage = ({ imagePlaceholder, imageSrc, hotspots, alt }: HotspotImageProps) => {
  const [activeHotspot, setActiveHotspot] = useState<string | null>(null);

  return (
    <div className="relative w-full rounded-lg border border-border bg-muted/30">
      {/* Image area - show actual image or placeholder */}
      {imageSrc ? (
        <div className="relative">
          <img 
            src={imageSrc} 
            alt={alt} 
            className="w-full h-auto object-contain"
          />
        </div>
      ) : (
        <div className="aspect-video bg-muted flex items-center justify-center">
          <div className="text-center p-8">
            <div className="w-16 h-16 mx-auto mb-4 rounded-lg bg-primary/10 flex items-center justify-center">
              <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <p className="text-muted-foreground text-sm">{imagePlaceholder}</p>
            <p className="text-xs text-muted-foreground/70 mt-1">{alt}</p>
          </div>
        </div>
      )}

      {/* Hotspot buttons */}
      {hotspots.map((hotspot, index) => (
        <div
          key={hotspot.id}
          className="absolute"
          style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%` }}
        >
          <button
            className={cn(
              "relative -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full",
              "bg-primary text-primary-foreground font-bold text-sm",
              "border-2 border-background shadow-lg",
              "hover:scale-110 transition-transform duration-200",
              "focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2",
              activeHotspot === hotspot.id && "ring-2 ring-primary ring-offset-2 scale-110"
            )}
            onMouseEnter={() => setActiveHotspot(hotspot.id)}
            onMouseLeave={() => setActiveHotspot(null)}
            onClick={() => setActiveHotspot(activeHotspot === hotspot.id ? null : hotspot.id)}
            aria-label={hotspot.label}
          >
            {index + 1}
          </button>

          {/* Tooltip */}
          {activeHotspot === hotspot.id && (
            <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 z-50 animate-in fade-in-0 zoom-in-95 duration-200">
              <div className="bg-popover text-popover-foreground rounded-lg shadow-xl border border-border p-3 min-w-[200px] max-w-[300px]">
                <p className="font-semibold text-sm text-primary">{hotspot.label}</p>
                <p className="text-xs text-muted-foreground mt-1">{hotspot.description}</p>
              </div>
              <div className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-popover" />
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default HotspotImage;
