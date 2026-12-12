"use client";

import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";

interface VimeoMeta {
  thumbnailUrl?: string;
  aspectRatio: number;
}

const vimeoMetaCache = new Map<string, Promise<VimeoMeta | null>>();

function fetchVimeoMeta(vimeoId: string): Promise<VimeoMeta | null> {
  const existing = vimeoMetaCache.get(vimeoId);
  if (existing) return existing;

  const request = fetch(
    `https://vimeo.com/api/oembed.json?width=960&url=${encodeURIComponent(
      `https://vimeo.com/${vimeoId}`,
    )}`,
  )
    .then((res) => (res.ok ? res.json() : null))
    .then((data: { thumbnail_url?: string; width?: number; height?: number } | null) => {
      if (!data) return null;
      const ratio =
        data.width && data.height && data.width > 0 && data.height > 0
          ? data.width / data.height
          : 16 / 9;
      return {
        thumbnailUrl: data.thumbnail_url,
        aspectRatio: ratio,
      };
    })
    .catch(() => null);

  vimeoMetaCache.set(vimeoId, request);
  return request;
}

interface VimeoPlayerProps {
  vimeoId: string;
  title: string;
  /**
   * - "poster": Lightweight Vimeo thumbnail image only (used in marquees/cards that open a modal or link).
   * - "facade": Lightweight thumbnail + Play button that mounts the Vimeo iframe only when clicked.
   * - "iframe": Immediately mounts the interactive Vimeo player (used inside open modals).
   */
  mode?: "poster" | "facade" | "iframe";
  autoplay?: boolean;
  className?: string;
}

/**
 * High-performance Vimeo player using a deduplicated oEmbed thumbnail cache and
 * click-to-play facade so scrolling pages never boot dozens of heavy iframes at once.
 */
export default function VimeoPlayer({
  vimeoId,
  title,
  mode = "facade",
  autoplay = false,
  className = "",
}: VimeoPlayerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(mode === "iframe");
  const [playing, setPlaying] = useState(mode === "iframe");
  const [meta, setMeta] = useState<VimeoMeta | null>(null);
  const [iframeLoaded, setIframeLoaded] = useState(false);

  useEffect(() => {
    if (inView) return;
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            observer.disconnect();
            break;
          }
        }
      },
      { rootMargin: "300px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [inView]);

  useEffect(() => {
    if (!inView || mode === "iframe") return;
    let active = true;
    fetchVimeoMeta(vimeoId).then((result) => {
      if (active && result) setMeta(result);
    });
    return () => {
      active = false;
    };
  }, [inView, vimeoId, mode]);

  const shouldAutoplay = mode === "iframe" ? autoplay : playing;
  const src = `https://player.vimeo.com/video/${vimeoId}?${
    shouldAutoplay ? "autoplay=1&" : ""
  }title=0&byline=0&portrait=0&dnt=1`;

  return (
    <div
      ref={containerRef}
      className={`relative h-full w-full overflow-hidden bg-[radial-gradient(circle_at_center,_rgba(254,189,21,0.16),_#121212_72%)] ${className}`}
    >
      {playing ? (
        <iframe
          src={src}
          title={title}
          loading="eager"
          onLoad={() => setIframeLoaded(true)}
          allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media"
          allowFullScreen
          className={`absolute inset-0 h-full w-full border-0 transition-opacity duration-300 ${
            iframeLoaded ? "opacity-100" : "opacity-0"
          }`}
        />
      ) : (
        <>
          {meta?.thumbnailUrl && (
            <img
              src={meta.thumbnailUrl}
              alt={title}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          )}

          {mode === "facade" && (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              aria-label={`Play video: ${title}`}
              className="group/play absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/25 transition-colors hover:bg-black/40"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-adko-gold text-adko-black shadow-xl transition-transform duration-300 group-hover/play:scale-110 sm:h-16 sm:w-16">
                <Play className="ml-0.5 h-6 w-6 fill-current" />
              </span>
              <span className="rounded-full bg-adko-black/80 px-3.5 py-1 font-mono text-[10px] font-bold tracking-[0.14em] text-adko-white uppercase">
                Play Reel
              </span>
            </button>
          )}
        </>
      )}
    </div>
  );
}
