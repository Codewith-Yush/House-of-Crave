"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { Sunset, ArrowRight, Sparkles, ChevronDown } from "lucide-react";
import { restaurantConfig } from "@/data/restaurant";

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoReady, setVideoReady] = useState(false);

  const forcePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    // Ensure audio stays muted so browser autoplay policy never restricts video playback
    video.muted = true;
    video.defaultMuted = true;

    if (video.ended || (video.duration && video.currentTime >= video.duration - 0.2)) {
      video.currentTime = 0;
    }

    if (video.paused) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setVideoReady(true);
          })
          .catch(() => {
            // Deferred by browser; will re-attempt on next tick or interaction
          });
      }
    } else {
      setVideoReady(true);
    }
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Configure properties directly on DOM node for strict cross-browser compliance
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.setAttribute("playsinline", "true");
    video.setAttribute("webkit-playsinline", "true");
    video.setAttribute("loop", "true");
    video.setAttribute("autoplay", "true");

    // Immediate playback attempt
    forcePlay();

    // Event listeners to guarantee non-stop playback
    const handleReady = () => {
      setVideoReady(true);
      forcePlay();
    };

    const handleLoopResume = () => {
      if (video) {
        video.currentTime = 0;
        forcePlay();
      }
    };

    video.addEventListener("loadeddata", handleReady);
    video.addEventListener("canplay", handleReady);
    video.addEventListener("playing", handleReady);
    video.addEventListener("ended", handleLoopResume);
    video.addEventListener("pause", forcePlay);

    // Watchdog interval: checks every 800ms to instantly revive playback if paused by browser
    const watchdog = setInterval(forcePlay, 800);

    // Visibility & focus handlers: restart immediately when tab gains focus or user switches back
    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        forcePlay();
      }
    };
    const handleFocus = () => forcePlay();

    // User gesture handlers: unblocks playback on first touch/click/scroll in any restrictive browser
    const handleInteraction = () => forcePlay();

    document.addEventListener("visibilitychange", handleVisibility);
    window.addEventListener("focus", handleFocus);
    window.addEventListener("pointerdown", handleInteraction, { passive: true });
    window.addEventListener("touchstart", handleInteraction, { passive: true });
    window.addEventListener("scroll", handleInteraction, { passive: true });
    window.addEventListener("keydown", handleInteraction, { passive: true });

    // IntersectionObserver: ensures video is active whenever Hero is anywhere in view
    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              forcePlay();
            }
          });
        },
        { threshold: 0.05 }
      );
      observer.observe(video);
    }

    return () => {
      clearInterval(watchdog);
      if (observer) observer.disconnect();
      video.removeEventListener("loadeddata", handleReady);
      video.removeEventListener("canplay", handleReady);
      video.removeEventListener("playing", handleReady);
      video.removeEventListener("ended", handleLoopResume);
      video.removeEventListener("pause", forcePlay);
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("focus", handleFocus);
      window.removeEventListener("pointerdown", handleInteraction);
      window.removeEventListener("touchstart", handleInteraction);
      window.removeEventListener("scroll", handleInteraction);
      window.removeEventListener("keydown", handleInteraction);
    };
  }, [forcePlay]);

  return (
    <section
      id="atelier"
      aria-label="House of Crave Hero Introduction"
      className="relative isolate w-full min-h-[100svh] overflow-hidden bg-primary text-on-primary flex flex-col -mt-24 md:-mt-28"
    >
      {/* ───────── Background Video Media ───────── */}
      <div className="absolute inset-0 -z-10 overflow-hidden bg-primary">
        {/* Poster image for instant first paint */}
        <Image
          src="/images/hero-terrace.jpg"
          alt="House of Crave Varanasi terrace"
          fill
          priority
          sizes="100vw"
          className={`object-cover object-center filter saturate-[0.95] contrast-[1.02] transition-opacity duration-1000 ${
            videoReady ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
        />

        {/* Primary Continuous Video Background */}
        <video
          ref={videoRef}
          src="/videos/hoc.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/images/hero-terrace.jpg"
          aria-hidden="true"
          className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 ${
            videoReady ? "opacity-100" : "opacity-0"
          }`}
          onLoadedData={() => setVideoReady(true)}
          onCanPlay={forcePlay}
          onPlay={() => setVideoReady(true)}
          onPause={forcePlay}
          onEnded={forcePlay}
        >
          <source src="/videos/hoc.mp4" type="video/mp4" />
        </video>

        {/* Readability overlays: cinematic dusk chiaroscuro vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/45 to-primary/40 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/85 via-primary/40 to-transparent pointer-events-none" />
        <div className="absolute inset-0 [background:radial-gradient(ellipse_at_center,transparent_35%,rgba(0,0,0,0.6)_100%)] pointer-events-none" />
      </div>

      {/* ───────── Top Ambient Status Badge ───────── */}
      <div className="relative w-full max-w-7xl mx-auto px-gutter pt-28 md:pt-36 flex justify-end">
        <div className="hidden sm:flex items-center gap-2.5 luxury-glass px-4 py-2.5 text-on-surface font-label-caps text-[10px] tracking-[0.2em] uppercase shadow-xl border border-secondary/30">
          <Sunset className="w-3.5 h-3.5 text-secondary animate-pulse" />
          <span className="font-semibold text-secondary">Sunset Service</span>
          <span className="text-outline">·</span>
          <span>Table 04 · Ahilyabai Pier</span>
        </div>
      </div>

      {/* ───────── Main Content ───────── */}
      <div className="relative flex-1 flex items-end w-full max-w-7xl mx-auto px-gutter pb-space-lg pt-6 md:pt-space-md">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-md lg:gap-space-lg items-end w-full">
          {/* Left: Editorial Headline & Actions */}
          <div className="lg:col-span-8 space-y-5 md:space-y-6 animate-luxury-fade-up">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-primary/50 backdrop-blur-md text-secondary-fixed-dim font-label-caps text-[10px] md:text-label-caps tracking-[0.25em] uppercase rounded-full border border-secondary/40 shadow-sm">
              <span className="font-serif text-xs text-secondary-fixed-dim">◊</span>
              <span>Haute Atelier · Kashi Sanctuary</span>
              <span className="w-1 h-1 rounded-full bg-secondary-fixed-dim/70" />
              <span className="text-[10px] tracking-[0.2em] opacity-85">
                EST. {restaurantConfig.establishedYear}
              </span>
            </div>

            <h1 className="font-serif text-[38px] sm:text-[54px] lg:text-[68px] xl:text-[76px] text-on-primary font-normal leading-[1.05] tracking-tight [text-shadow:0_2px_24px_rgba(0,0,0,0.45)]">
              Sanctuary of Riverine{" "}
              <span className="italic font-light text-secondary-fixed-dim block sm:inline">
                Gastronomie
              </span>
            </h1>

            <p className="text-body-md sm:text-body-lg text-on-primary/90 max-w-2xl font-light leading-relaxed [text-shadow:0_1px_12px_rgba(0,0,0,0.4)]">
              Where sacred millennia-old Varanasi stone architecture meets contemporary
              culinary quietude. An ethereal pavilion above the timeless ghats, honoring
              local wild terroir, Vedic botanical essences, and Parisian culinary rigor.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                href="#booking-monolith"
                className="group inline-flex items-center gap-2.5 px-7 py-4 bg-secondary text-on-secondary font-label-caps text-label-caps tracking-[0.2em] uppercase transition-all duration-300 border border-secondary hover:bg-transparent hover:text-on-primary hover:border-on-primary/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-fixed-dim shadow-lg"
              >
                <span className="font-serif text-xs">◊</span>
                <span>Request Table Access</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1 text-secondary-fixed" />
              </Link>

              <Link
                href="/menu"
                className="px-6 py-4 bg-primary/40 backdrop-blur-md text-on-primary font-label-caps text-label-caps tracking-[0.16em] uppercase border border-on-primary/40 transition-colors hover:bg-on-primary/10 hover:border-on-primary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-fixed-dim"
              >
                View Folio
              </Link>
            </div>
          </div>

          {/* Right: Degustation Card Monolith */}
          <div className="lg:col-span-4 animate-luxury-fade-up delay-200 lg:justify-self-end w-full max-w-sm">
            <div className="luxury-glass p-6 border border-secondary/40 shadow-2xl space-y-3.5">
              <div className="flex items-center gap-2">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-secondary" />
                <p className="font-label-caps text-[10px] text-secondary uppercase tracking-[0.25em] font-semibold">
                  {restaurantConfig.pricing.curatedDegustationName}
                </p>
              </div>
              <div className="font-serif text-3xl text-on-surface tracking-wide flex items-baseline gap-1.5">
                <span>{restaurantConfig.pricing.indicativePricePerGuest}</span>
                <span className="text-xs font-sans font-normal text-on-surface-variant tracking-normal">
                  / Guest · {restaurantConfig.pricing.sequencesCount}
                </span>
              </div>
              <p className="font-serif italic text-base text-on-surface-variant leading-snug border-t border-secondary/20 pt-3">
                “Evening Aarti embers mirrored upon the quiet bend of the Ganges.”
              </p>
              <p className="font-label-caps text-[10px] text-secondary/90 uppercase tracking-[0.22em] font-semibold">
                Terrace Vista · South Loggia
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ───────── Bottom Utility Bar ───────── */}
      <div className="relative w-full max-w-7xl mx-auto px-gutter pb-6 flex items-center justify-between">
        <button
          type="button"
          onClick={forcePlay}
          aria-label="Continuous atmospheric ambiance active"
          className="inline-flex items-center gap-2.5 px-3.5 py-2 bg-primary/60 backdrop-blur-md border border-secondary/40 text-on-primary font-label-caps text-[10px] tracking-[0.22em] uppercase shadow-sm hover:border-secondary/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-fixed-dim"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
          </span>
          <span className="text-secondary-fixed-dim font-medium">Continuous Ambiance</span>
        </button>

        <Link
          href="#story"
          aria-label="Scroll to manifesto"
          className="hidden md:flex flex-col items-center gap-1 text-on-primary/70 hover:text-secondary-fixed-dim transition-colors"
        >
          <span className="font-label-caps text-[10px] tracking-[0.3em] uppercase">Scroll</span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </Link>

        <div className="hidden md:flex items-center gap-2 text-on-primary/90 font-label-caps text-[10px] tracking-[0.25em] uppercase">
          <Sparkles className="w-3 h-3 text-secondary-fixed-dim" />
          <span>{restaurantConfig.coordinates.dms}</span>
        </div>
      </div>
    </section>
  );
}