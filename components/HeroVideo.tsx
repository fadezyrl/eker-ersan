"use client";

import { useEffect, useRef } from "react";
import { HERO_POSTER, HERO_VIDEO } from "@/lib/site";

type HeroVideoProps = {
  label: string;
};

export function HeroVideo({ label }: HeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const applyMotionPreference = () => {
      if (media.matches) {
        video.pause();
        return;
      }
      video.play().catch(() => {
        // Autoplay can be blocked; the founder poster stays visible.
      });
    };

    applyMotionPreference();
    media.addEventListener("change", applyMotionPreference);
    return () => media.removeEventListener("change", applyMotionPreference);
  }, []);

  return (
    <div id="hero" className="hero-media">
      <video
        ref={videoRef}
        className="hero-video"
        autoPlay
        muted
        loop
        playsInline
        poster={HERO_POSTER}
        preload="metadata"
        aria-label={label}
      >
        <source src={HERO_VIDEO} type="video/mp4" />
      </video>
    </div>
  );
}
