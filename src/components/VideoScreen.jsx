import React, { useEffect, useRef } from 'react';

export default function VideoScreen({ source, loop = false, muted = false, onTap, onEnded }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;

    if (!video) {
      return;
    }

    video.muted = muted;
    video.currentTime = 0;
    video.play().catch(() => {
      if (!muted) {
        video.muted = true;
        video.play().catch(() => {});
      }
    });
  }, [muted, source]);

  return (
    <section className="screen video-screen" onPointerUp={() => onTap?.(videoRef.current)}>
      <video
        ref={videoRef}
        className="screen-video"
        src={source}
        autoPlay
        muted={muted}
        defaultMuted={muted}
        playsInline
        loop={loop}
        controls={false}
        preload="auto"
        onEnded={onEnded}
      />
    </section>
  );
}
