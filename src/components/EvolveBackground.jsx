import React, { useEffect, useRef } from 'react';

export default function EvolveBackground() {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;

    const play = () => {
      video.muted = true;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Autoplay policy fallback
        });
      }
    };

    // Stop decoding the full-screen video while the tab is in the background.
    const onVisibility = () => (document.hidden ? video.pause() : play());
    document.addEventListener('visibilitychange', onVisibility);
    play();
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  return (
    <div 
      className="fixed inset-0 w-full h-full overflow-hidden pointer-events-none -z-30 bg-black select-none"
      aria-hidden="true"
    >
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="/evolve-poster.jpg"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      >
        <source src="/evolve-bg.mp4" type="video/mp4" />
        <source 
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260809_012548_ef22562c-c0ae-4816-ad9d-f8922af4e6a7.mp4" 
          type="video/mp4" 
        />
      </video>
    </div>
  );
}
