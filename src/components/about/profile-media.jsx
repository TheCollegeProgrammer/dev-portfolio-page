"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { aboutMedia } from "@/lib/data/about-media";
import { cn } from "@/lib/utils";

const VIDEO_PATTERN = /\.(mp4|webm|ogg|mov)(\?.*)?$/i;

export function ProfileMedia({ className }) {
  const container = useRef(null);
  const video = useRef(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const src = aboutMedia.src;
  const isVideo =
    aboutMedia.type === "video" || (src ? VIDEO_PATTERN.test(src) : false);
  const hasMedia = Boolean(src) && !failed;
  const isVideoReady = hasMedia && isVideo;
  const isImageReady = hasMedia && !isVideo;
  const staticVideoUnavailable = isVideoReady && reducedMotion && !aboutMedia.poster;
  const showPlaceholder = !hasMedia || staticVideoUnavailable;
  const imageSrc =
    reducedMotion && aboutMedia.reducedMotionSrc
      ? aboutMedia.reducedMotionSrc
      : src;
  const mediaStyle = {
    objectFit: aboutMedia.objectFit,
    objectPosition: aboutMedia.objectPosition,
  };

  useEffect(() => {
    const videoEl = video.current;
    const containerEl = container.current;
    if (!videoEl || !containerEl || !isVideoReady || staticVideoUnavailable) {
      return undefined;
    }

    let visible = false;
    const sync = () => {
      const shouldPlay =
        visible &&
        !document.hidden &&
        !reducedMotion &&
        aboutMedia.autoplay;
      if (shouldPlay) {
        videoEl.play().catch(() => {});
      } else {
        videoEl.pause();
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        sync();
      },
      { threshold: 0.15 }
    );

    observer.observe(containerEl);
    document.addEventListener("visibilitychange", sync);
    sync();

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      videoEl.pause();
    };
  }, [isVideoReady, reducedMotion, staticVideoUnavailable]);

  return (
    <div ref={container} className={cn("absolute inset-0", className)}>
      {isVideoReady && !staticVideoUnavailable ? (
        <video
          ref={video}
          src={src}
          poster={aboutMedia.poster ?? undefined}
          muted={aboutMedia.muted}
          loop={aboutMedia.loop}
          playsInline
          preload="metadata"
          aria-label={aboutMedia.alt}
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full"
          style={mediaStyle}
        />
      ) : null}

      {isImageReady ? (
        <Image
          src={imageSrc}
          alt={aboutMedia.alt}
          fill
          unoptimized
          sizes="(min-width: 1024px) 40vw, 100vw"
          onError={() => setFailed(true)}
          className="object-cover"
          style={mediaStyle}
        />
      ) : null}

      {showPlaceholder ? (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative flex h-48 w-48 items-center justify-center rounded-full border border-white/10 sm:h-56 sm:w-56">
            <div className="absolute inset-5 rounded-full border border-brand/15" />
            <div className="absolute inset-10 rounded-full border border-white/[0.06]" />
            <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-white/[0.05]" />
            <div className="absolute top-1/2 h-px w-full -translate-y-1/2 bg-white/[0.05]" />
            <span className="relative font-display text-[6rem] font-medium leading-none text-ink/[0.08] sm:text-[7rem]">
              D
            </span>
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 font-mono text-[0.5rem] uppercase tracking-[0.32em] text-brand/80">
              Self / 2026
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
