"use client";

import { useEffect, useRef, useState } from "react";

const clips = [
  {
    id: "campus",
    title: "Campus",
    detail: "Demo clip",
    src: "/discover/campus.mp4",
    poster: "/discover/campus.jpg",
  },
  {
    id: "classroom",
    title: "Classroom",
    detail: "Demo clip",
    src: "/discover/classroom.mp4",
    poster: "/discover/classroom.jpg",
  },
  {
    id: "library",
    title: "Library",
    detail: "Demo clip",
    src: "/discover/library.mp4",
    poster: "/discover/library.jpg",
  },
];

export function DiscoverVideos() {
  const scroller = useRef<HTMLDivElement>(null);
  const previewRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const fullRef = useRef<HTMLVideoElement>(null);
  const previewingRef = useRef<string | null>(null);
  const [previewId, setPreviewId] = useState<string | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    if (!activeId) return;
    const video = fullRef.current;
    if (!video) return;
    video.currentTime = 0;
    void video.play().catch(() => undefined);
  }, [activeId]);

  useEffect(() => {
    if (!activeId) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveId(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeId]);

  function startPreview(id: string) {
    if (activeId) return;
    const video = previewRefs.current[id];
    if (!video) return;
    previewingRef.current = id;
    setPreviewId(id);
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    try {
      video.currentTime = 0;
    } catch {
      // Some browsers reject a seek before the clip metadata is ready.
    }
    void video.play().then(() => {
      if (previewingRef.current === id) return;
      video.pause();
      try {
        video.currentTime = 0;
      } catch {
        // Ignore a seek that happens before the clip is ready.
      }
    }).catch(() => {
      if (previewingRef.current !== id) return;
      video.muted = true;
      void video.play().catch(() => undefined);
    });
  }

  function stopPreview(id: string) {
    if (previewingRef.current === id) previewingRef.current = null;
    const video = previewRefs.current[id];
    if (video) {
      video.pause();
      try {
        video.currentTime = 0;
      } catch {
        // Ignore a seek that happens before the clip is ready.
      }
    }
    setPreviewId((current) => (current === id ? null : current));
  }

  function openClip(id: string) {
    stopPreview(id);
    setActiveId(id);
  }

  function scrollByCard(direction: -1 | 1) {
    const node = scroller.current;
    if (!node) return;
    const card = node.querySelector("article");
    const width = card instanceof HTMLElement ? card.offsetWidth + 16 : node.clientWidth;
    node.scrollBy({ left: direction * width, behavior: "smooth" });
  }

  return (
    <div>
      <div
        ref={scroller}
        className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-3 md:overflow-visible md:pb-0"
      >
        {clips.map((clip) => {
          const playing = activeId === clip.id;
          const previewing = previewId === clip.id && !playing;
          return (
            <article
              key={clip.id}
              className="relative h-[32rem] w-[min(22rem,82vw)] shrink-0 snap-start overflow-hidden rounded-[1.75rem] bg-navy md:h-[36rem] md:w-auto"
            >
              {playing ? (
                <video
                  ref={fullRef}
                  className="h-full w-full object-cover"
                  src={clip.src}
                  poster={clip.poster}
                  controls
                  playsInline
                  preload="metadata"
                >
                  Your browser does not support video playback.
                </video>
              ) : (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={clip.poster} alt="" className="absolute inset-0 h-full w-full object-cover" />
                  <video
                    ref={(node) => {
                      previewRefs.current[clip.id] = node;
                    }}
                    className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
                      previewing ? "opacity-100" : "opacity-0"
                    }`}
                    src={clip.src}
                    poster={clip.poster}
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    aria-hidden="true"
                  />
                  <button
                    type="button"
                    className="absolute inset-0 z-10"
                    onPointerEnter={(event) => {
                      if (event.pointerType === "touch") return;
                      startPreview(clip.id);
                    }}
                    onPointerLeave={(event) => {
                      if (event.pointerType === "touch") return;
                      stopPreview(clip.id);
                    }}
                    onFocus={() => startPreview(clip.id)}
                    onBlur={() => stopPreview(clip.id)}
                    onClick={() => openClip(clip.id)}
                  >
                    <span className="sr-only">Play the {clip.title} demo clip</span>
                  </button>
                  <span className="pointer-events-none absolute right-5 bottom-24 z-10 flex h-14 w-14 items-center justify-center rounded-full bg-blue text-white shadow-md">
                    <span aria-hidden="true" className="ml-0.5 text-xl leading-none">
                      ▶
                    </span>
                  </span>
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-navy/85 to-transparent px-5 pt-16 pb-5 text-white">
                    <p className="text-2xl font-semibold">{clip.title}</p>
                    <p className="mt-1 text-sm text-white/80">{clip.detail}</p>
                  </div>
                </>
              )}
              {playing ? (
                <button
                  type="button"
                  className="absolute top-4 right-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white text-2xl leading-none text-blue shadow-md"
                  onClick={() => setActiveId(null)}
                >
                  <span className="sr-only">Close the {clip.title} demo clip</span>
                  <span aria-hidden="true">×</span>
                </button>
              ) : null}
            </article>
          );
        })}
      </div>
      <div className="mt-4 flex gap-3 md:hidden">
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-blue"
          onClick={() => scrollByCard(-1)}
        >
          <span className="sr-only">Previous demo clip</span>
          <span aria-hidden="true">←</span>
        </button>
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-blue"
          onClick={() => scrollByCard(1)}
        >
          <span className="sr-only">Next demo clip</span>
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
}
