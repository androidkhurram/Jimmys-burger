"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Props = {
  posterSrc: string;
  videoSrc: string;
};

/**
 * Full-bleed autoplay loop (muted + playsInline for mobile).
 * Respects `prefers-reduced-motion` by showing the poster image only.
 */
export function HeroVideoBackdrop({ posterSrc, videoSrc }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [staticOnly, setStaticOnly] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStaticOnly(true);
    }
  }, []);

  useEffect(() => {
    if (staticOnly || !ref.current) return;
    const v = ref.current;
    v.defaultMuted = true;
    v.muted = true;
    v.play().catch(() => {});
  }, [staticOnly]);

  if (staticOnly) {
    return (
      <Image
        src={posterSrc}
        alt=""
        fill
        priority
        className="z-0 object-cover"
        sizes="100vw"
      />
    );
  }

  return (
    <video
      ref={ref}
      className="absolute inset-0 z-0 h-full w-full object-cover"
      autoPlay
      muted
      loop
      playsInline
      poster={posterSrc}
      preload="metadata"
      aria-hidden
    >
      <source src={videoSrc} type="video/mp4" />
    </video>
  );
}
