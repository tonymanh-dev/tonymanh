"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

// Plays only while on screen, and never for people who prefer reduced motion.
export default function MacDemo() {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = video.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) el.play().catch(() => {});
      else el.pause();
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative aspect-[3540/2150] w-full">
      <video
        ref={video}
        src="/showcase/voicera.mp4"
        poster="/showcase/voicera-poster.jpg"
        muted
        loop
        playsInline
        preload="none"
        aria-label="Voicera turning speech into an email on a Mac"
        className="absolute left-[9.29%] top-[3.16%] h-[86.7%] w-[81.36%] rounded-t-[1.5%] object-cover"
      />
      <Image
        src="/showcase/mac-frame.webp"
        alt=""
        fill
        sizes="(min-width: 1024px) 720px, 100vw"
        className="pointer-events-none"
      />
    </div>
  );
}
