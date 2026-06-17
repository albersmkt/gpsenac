import React, { useCallback, useMemo, useRef, useState } from 'react';
import { tourScreens } from './config/tourScreens.js';
import VideoScreen from './components/VideoScreen.jsx';
import BlankScreen from './components/BlankScreen.jsx';

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const appRef = useRef(null);

  const currentScreen = tourScreens[currentIndex];

  const goToNextScreen = useCallback(() => {
    setCurrentIndex((index) => Math.min(index + 1, tourScreens.length - 1));
  }, []);

  const requestFullscreen = useCallback(() => {
    const element = appRef.current;

    if (!element || document.fullscreenElement) {
      return;
    }

    element.requestFullscreen?.().catch(() => {
      // Browsers can block fullscreen if the interaction is not considered user initiated.
    });
  }, []);

  const handleOpeningTouch = useCallback((video) => {
    requestFullscreen();

    if (video?.muted) {
      video.muted = false;
      video.play().catch(() => {});
      return;
    }

    goToNextScreen();
  }, [goToNextScreen, requestFullscreen]);

  const screen = useMemo(() => {
    if (currentScreen.type === 'blank') {
      return <BlankScreen />;
    }

    return (
      <VideoScreen
        key={currentScreen.id}
        source={currentScreen.source}
        loop={currentScreen.loop}
        muted={currentScreen.muted}
        onTap={currentScreen.advanceOnTap ? handleOpeningTouch : undefined}
        onEnded={currentScreen.advanceOnEnd ? goToNextScreen : undefined}
      />
    );
  }, [currentScreen, goToNextScreen, handleOpeningTouch]);

  return (
    <main ref={appRef} className="totem-app" aria-label="Tour institucional">
      {screen}
    </main>
  );
}
