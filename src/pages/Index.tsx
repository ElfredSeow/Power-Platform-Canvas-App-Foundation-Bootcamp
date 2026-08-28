import { useState, useCallback } from "react";
import SlideViewer from "@/components/slides/SlideViewer";
import RaidSplash from "@/components/RaidSplash";

const SPLASH_SHOWN_KEY = "raid-splash-shown";

const Index = () => {
  const [showSplash, setShowSplash] = useState(() => {
    return !sessionStorage.getItem(SPLASH_SHOWN_KEY);
  });

  const handleSplashComplete = useCallback(() => {
    sessionStorage.setItem(SPLASH_SHOWN_KEY, "1");
    setShowSplash(false);
  }, []);

  return (
    <>
      {showSplash && <RaidSplash onComplete={handleSplashComplete} />}
      <SlideViewer />
    </>
  );
};

export default Index;
