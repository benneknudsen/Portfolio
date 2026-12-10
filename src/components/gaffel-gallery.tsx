"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { useLang } from "@/lib/i18n";

/**
 * The nine OpenDesign screens, in the order they are shown. Paths live here
 * and nowhere else; the copy only carries the caption and alt text, keyed by
 * `id`.
 */
const SCREENS = [
  { id: "uge", src: "/gaffel/uge.webp", width: 1600, height: 1600 },
  { id: "ugestart", src: "/gaffel/ugestart.webp", width: 1600, height: 1600 },
  { id: "opskrifter", src: "/gaffel/opskrifter.webp", width: 1600, height: 1600 },
  { id: "opskrift", src: "/gaffel/opskrift.webp", width: 1600, height: 1600 },
  { id: "kogetilstand", src: "/gaffel/kogetilstand.webp", width: 1600, height: 1600 },
  { id: "inspiration", src: "/gaffel/inspiration.webp", width: 1600, height: 1600 },
  { id: "indkoeb", src: "/gaffel/indkoeb.webp", width: 1600, height: 1600 },
  { id: "setup", src: "/gaffel/setup.webp", width: 1600, height: 1600 },
  { id: "copilot", src: "/gaffel/copilot.webp", width: 1600, height: 1600 },
] as const;

const TOTAL = SCREENS.length;

/**
 * Embla-based gallery for the Gaffel case. One slide per screen on mobile; from
 * 760px the active slide plus a sliver of the next is visible. Keyboard
 * arrows, prev/next buttons and dots all drive the same carousel, and an
 * `aria-live` counter announces where the user is.
 */
export function GaffelGallery() {
  const { t } = useLang();
  const c = t.caseGaffel;

  const rootRef = useRef<HTMLDivElement | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [index, setIndex] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const duration = reducedMotion ? 0 : 25;
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    loop: false,
    duration,
  });

  // Native `loading="lazy"` never fires for the off-screen slides: they sit
  // clipped inside the carousel's overflow, so Chromium does not consider them
  // near the viewport. The first screen stays eager for LCP; the rest start
  // loading straight after hydration so a swipe never lands on an empty frame.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    for (const img of root.querySelectorAll("img")) {
      if (img.loading === "lazy") img.loading = "eager";
    }
  }, []);

  // Reduced motion is a runtime preference: read it on mount and follow it.
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  const syncControls = useCallback(() => {
    if (!emblaApi) return;
    setIndex(emblaApi.selectedScrollSnap());
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  // Subscribe first so reInit (below) is observed and the controls start correct.
  // Initial state needs no sync: at index 0 of nine slides prev is disabled and
  // next is enabled, which is exactly what the useState defaults say.
  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", syncControls).on("reInit", syncControls);
    return () => {
      emblaApi.off("select", syncControls).off("reInit", syncControls);
    };
  }, [emblaApi, syncControls]);

  // Embla reads `duration` at init; re-init only if the preference changed.
  const durationRef = useRef(duration);
  useEffect(() => {
    if (!emblaApi) return;
    if (durationRef.current === duration) return;
    durationRef.current = duration;
    emblaApi.reInit({ duration });
    syncControls();
  }, [emblaApi, duration, syncControls]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const onKeyDown = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        scrollPrev();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        scrollNext();
      }
    },
    [scrollPrev, scrollNext],
  );

  const active = SCREENS[index] ?? SCREENS[0];
  const caption = c.gallery.items[active.id].caption;

  return (
    <div className="ggal" ref={rootRef}>
      <div
        className="ggal-viewport"
        ref={emblaRef}
        role="region"
        aria-roledescription="carousel"
        aria-label={c.galleryTitle}
        tabIndex={0}
        onKeyDown={onKeyDown}
      >
        <div className="ggal-track">
          {SCREENS.map((screen, i) => (
            <div
              key={screen.id}
              className="ggal-slide"
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} ${c.galleryCounter} ${TOTAL}`}
            >
              <div className="ggal-frame">
                {/* Fixed 1600×1600 WebP — already sized, so skip the optimiser. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={screen.src}
                  alt={c.gallery.items[screen.id].alt}
                  width={screen.width}
                  height={screen.height}
                  draggable={false}
                  decoding="async"
                  loading={i === 0 ? "eager" : "lazy"}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="ggal-controls">
        <button
          type="button"
          className="ggal-btn"
          aria-label={c.galleryPrev}
          onClick={scrollPrev}
          disabled={!canScrollPrev}
        >
          <span aria-hidden>{"←"}</span>
        </button>
        <button
          type="button"
          className="ggal-btn"
          aria-label={c.galleryNext}
          onClick={scrollNext}
          disabled={!canScrollNext}
        >
          <span aria-hidden>{"→"}</span>
        </button>
        <div className="ggal-dots">
          {SCREENS.map((screen, i) => (
            <button
              key={screen.id}
              type="button"
              className="ggal-dot"
              aria-label={`${c.galleryGoTo} ${i + 1}`}
              aria-current={index === i ? "true" : undefined}
              onClick={() => emblaApi?.scrollTo(i)}
            />
          ))}
        </div>
      </div>

      <div className="ggal-meta">
        <p className="ggal-count" aria-live="polite">
          {`${index + 1} ${c.galleryCounter} ${TOTAL}`}
        </p>
        <p className="ggal-caption">{caption}</p>
      </div>
    </div>
  );
}
