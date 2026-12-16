"use client";

import { useEffect, useRef } from "react";

type NetworkInfo = { saveData?: boolean; effectiveType?: string };

/**
 * Apple's engine (WebKit): every browser on iPhone/iPad (Safari, and Chrome too) plus Safari on Mac.
 * It answers "maybe" for WebM/VP9 but often cannot play it, while H.264 MP4 always works there.
 */
function isAppleWebKit(): boolean {
  const ua = navigator.userAgent;
  const iOS = /iPad|iPhone|iPod/.test(ua) || (ua.includes("Macintosh") && navigator.maxTouchPoints > 1);
  const macSafari = /Safari\//.test(ua) && !/Chrome|Chromium|CriOS|FxiOS|Edg|OPR|Android/.test(ua);
  return iOS || macSafari;
}

/** WebM only where the browser is sure it can play it (Chrome/Edge/Firefox/Android), never on Apple devices. */
function canUseWebm(): boolean {
  if (isAppleWebKit()) return false;
  return document.createElement("video").canPlayType('video/webm; codecs="vp9"') === "probably";
}

export default function LazyVideo({
  src,
  webmSrc,
  className,
  minWidth = 0,
  poster,
}: {
  /** H.264 MP4: plays everywhere, and is the fallback when the WebM fails. */
  src: string;
  /** Smaller WebM alternative, used when the browser can surely play it. */
  webmSrc?: string;
  className?: string;
  minWidth?: number;
  /** Image shown while the video loads, or instead of it when it cannot play (Reduce Motion, Low Power Mode). */
  poster?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const connection = (navigator as Navigator & { connection?: NetworkInfo }).connection;
    const skip =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.innerWidth < minWidth ||
      connection?.saveData ||
      /(^|-)2g$/.test(connection?.effectiveType ?? "");
    if (skip) return;

    // If the chosen file fails (e.g. a WebM the device cannot decode), switch to the MP4 once.
    const fallBackToMp4 = () => {
      if (video.getAttribute("src") === src) return;
      video.src = src;
      video.play().catch(() => { });
    };
    video.addEventListener("error", fallBackToMp4);

    video.src = webmSrc && canUseWebm() ? webmSrc : src;
    video.load();
    video.play().catch(() => { });
    return () => {
      video.removeEventListener("error", fallBackToMp4);
    };
  }, [src, webmSrc, minWidth]);

  return <video ref={ref} className={className} muted loop playsInline preload="none" poster={poster} aria-hidden="true" />;
}
