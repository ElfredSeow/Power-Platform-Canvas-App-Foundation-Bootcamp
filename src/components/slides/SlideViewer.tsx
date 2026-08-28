import { useState, useCallback, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { DeckType } from "@/types/slides";
import { overviewDeck } from "@/data/overviewSlides";
import { handsOnDeck } from "@/data/handsOnSlides";
import SlideNavigation from "./SlideNavigation";
import SlideContent from "./SlideContent";

const SlideViewer = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeDeck, setActiveDeck] = useState<DeckType>(() => {
    const deck = searchParams.get("deck");
    return deck === "hands-on" ? "hands-on" : "overview";
  });
  const [currentSlideIndex, setCurrentSlideIndex] = useState(() => {
    const slide = searchParams.get("slide");
    const slideNum = slide ? parseInt(slide, 10) - 1 : 0;
    return slideNum >= 0 ? slideNum : 0;
  });

  // Sync URL params on initial load
  useEffect(() => {
    const deck = searchParams.get("deck");
    const slide = searchParams.get("slide");
    
    if (deck || slide) {
      if (deck === "hands-on" || deck === "overview") {
        setActiveDeck(deck);
      }
      if (slide) {
        const slideNum = parseInt(slide, 10) - 1;
        const maxSlide = (deck === "hands-on" ? handsOnDeck : overviewDeck).slides.length - 1;
        setCurrentSlideIndex(Math.max(0, Math.min(slideNum, maxSlide)));
      }
      // Clear params after applying
      setSearchParams({}, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  const currentDeck = activeDeck === "overview" ? overviewDeck : handsOnDeck;
  const currentSlide = currentDeck.slides[currentSlideIndex];

  const handleDeckChange = useCallback((deck: DeckType) => {
    setActiveDeck(deck);
    setCurrentSlideIndex(0);
  }, []);

  const handlePrevious = useCallback(() => {
    setCurrentSlideIndex((prev) => Math.max(0, prev - 1));
  }, []);

  const handleNext = useCallback(() => {
    setCurrentSlideIndex((prev) => Math.min(currentDeck.slides.length - 1, prev + 1));
  }, [currentDeck.slides.length]);

  const handlePrint = useCallback(() => {
    window.print();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <SlideNavigation
        currentSlide={currentSlideIndex + 1}
        totalSlides={currentDeck.slides.length}
        onPrevious={handlePrevious}
        onNext={handleNext}
        activeDeck={activeDeck}
        onDeckChange={handleDeckChange}
        onPrint={handlePrint}
      />

      <main className="container mx-auto px-4 py-6 lg:py-8 max-w-6xl">
        <SlideContent slide={currentSlide} isOverview={activeDeck === "overview"} />
      </main>

      {/* Keyboard navigation */}
      <div className="sr-only">Use arrow keys to navigate slides</div>
    </div>
  );
};

export default SlideViewer;
