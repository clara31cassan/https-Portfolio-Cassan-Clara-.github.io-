"use client";

import React, { useRef, useState, useEffect } from "react";
import { PROFILE } from "@/lib/data";
import { assetPath } from "@/lib/assets";
import { useScroll } from "@/lib/scroll";
import { useLanguage } from "@/lib/language";

export function Hero() {
  const { scrollTo } = useScroll();
  const { language, toggleLanguage, t } = useLanguage();
  const videoRef = useRef<HTMLVideoElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [autoplayBlocked, setAutoplayBlocked] = useState(true);

  // Video autoplay & audio unlock logic
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Attempt unmuted play first
    video.muted = false;
    const playPromise = video.play();

    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true);
          setIsMuted(false);
          setAutoplayBlocked(false);
        })
        .catch(() => {
          // Autoplay with audio was blocked by browser
          video.muted = true;
          video.play().then(() => {
            setIsPlaying(true);
            setIsMuted(true);
            setAutoplayBlocked(true);
          });
        });
    }

    // Unlock sound on first user gesture
    const unlockSound = () => {
      if (video) {
        video.muted = false;
        setIsMuted(false);
        setAutoplayBlocked(false);
      }
      cleanupListeners();
    };

    const cleanupListeners = () => {
      window.removeEventListener("pointerdown", unlockSound);
      window.removeEventListener("keydown", unlockSound);
      window.removeEventListener("touchend", unlockSound);
    };

    window.addEventListener("pointerdown", unlockSound, { once: true });
    window.addEventListener("keydown", unlockSound, { once: true });
    window.addEventListener("touchend", unlockSound, { once: true });

    return () => {
      cleanupListeners();
    };
  }, []);

  // IntersectionObserver: Pause when < 35% visible, resume when back
  useEffect(() => {
    const heroEl = heroRef.current;
    const video = videoRef.current;
    if (!heroEl || !video) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && entry.intersectionRatio >= 0.35) {
          video.play().catch(() => {});
          setIsPlaying(true);
        } else {
          video.pause();
          setIsPlaying(false);
        }
      },
      {
        threshold: [0.35],
      }
    );

    observer.observe(heroEl);
    return () => observer.disconnect();
  }, []);

  // Sound toggle button handler
  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;

    if (isMuted) {
      video.muted = false;
      setIsMuted(false);
      setAutoplayBlocked(false);
    } else {
      video.muted = true;
      setIsMuted(true);
    }
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-[100svh] w-full flex flex-col justify-between pt-24 pb-12 overflow-hidden"
    >
      {/* Background Giant Outlined Ghost Word: CLARA */}
      <div
        className="absolute inset-0 flex items-center justify-center select-none pointer-events-none z-0"
        aria-hidden="true"
      >
        <span
          className="font-bold tracking-tighter text-[22vw] leading-none opacity-40 uppercase"
          style={{
            WebkitTextStroke: "1.5px rgba(13, 13, 13, 0.16)",
            color: "transparent",
            fontFamily: "var(--font-inter-tight)",
          }}
        >
          {PROFILE.firstName}
        </span>
      </div>

      {/* Main Content Area */}
      <div className="container-custom relative z-10 w-full flex-1 flex flex-col justify-between">
        {/* Top Tag & Status + Prominent Language Switcher at the very beginning */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono uppercase tracking-widest text-[#77756f] pt-4">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#0d0d0d] animate-pulse" />
            <span>
              {t(
                "Available for Aerospace Engineering & Apprenticeships",
                "Disponible pour l'Ingénierie Aérospatiale & Alternances"
              )}
            </span>
          </div>

          <div className="flex items-center gap-4">
            {/* Prominent Language Switcher Pill Option */}
            <button
              onClick={toggleLanguage}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[rgba(13,13,13,0.18)] bg-[#ffffff] hover:bg-[#0d0d0d] hover:text-[#ffffff] transition-all text-[11px] font-mono font-bold shadow-sm"
              aria-label={t("Switch language to French", "Passer la langue en anglais")}
            >
              <span>🌐</span>
              <span>
                {language === "en"
                  ? "Passer le portfolio en Français 🇫🇷"
                  : "Switch portfolio to English 🇬🇧"}
              </span>
            </button>
            <span className="hidden md:inline">{PROFILE.location}</span>
          </div>
        </div>

        {/* Center: The Hero Video Component */}
        <div className="relative my-auto flex items-center justify-center py-6">
          <div
            className="relative flex items-center justify-center"
            style={{
              height: "clamp(460px, 68svh, 860px)",
              aspectRatio: "768 / 960",
            }}
          >
            {/* The video with mix-blend-mode: multiply */}
            <video
              ref={videoRef}
              muted={isMuted}
              loop
              playsInline
              preload="auto"
              poster={assetPath("/portrait-bust.webp")}
              className="w-full h-full object-contain mix-blend-multiply select-none"
              style={{
                filter: "contrast(1.02)",
              }}
            >
              <source src={assetPath("/hero/hero.webm")} type="video/webm" />
              <source src={assetPath("/hero/hero.mp4")} type="video/mp4" />
              Your browser does not support the video tag.
            </video>

            {/* Sound control button: 46px round solid ink button */}
            <div className="absolute bottom-4 right-4 z-20">
              <div className="relative">
                {autoplayBlocked && (
                  <span className="absolute -inset-1 rounded-full bg-[#0d0d0d] opacity-25 animate-ping pointer-events-none" />
                )}
                <button
                  onClick={toggleSound}
                  className="w-[46px] h-[46px] rounded-full bg-[#0d0d0d] text-[#ffffff] flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4"
                  aria-label={isMuted ? "Unmute audio" : "Mute audio"}
                >
                  {isMuted ? (
                    // Play / Unmute Triangle icon ▶
                    <svg className="w-4 h-4 fill-current ml-0.5" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  ) : (
                    // Pause / Sound Bars icon ❚❚
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Hero Info & CTAs */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end pt-4 pb-2 border-t border-[rgba(13,13,13,0.08)]">
          <div className="md:col-span-8">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[#0d0d0d] leading-[1.05]">
              {t("Fluid Mechanics & Aerospace ", "Ingénieure Mécanique des Fluides & ")}
              <span className="font-serif-italic text-[#77756f]">
                {t("Engineer.", "Aéronautique.")}
              </span>
            </h1>
            <p className="mt-3 text-sm md:text-base text-[#3a3a3a] max-w-2xl font-normal leading-relaxed">
              {language === "fr" ? (
                <>
                  Élève-ingénieure à l&apos;<strong>ENSEEIHT</strong> &amp; apprentie chez{" "}
                  <strong>Liebherr Aerospace Toulouse</strong> au sein du Département Énergie. Spécialisée en mécanique des fluides, énergie et environnement.
                </>
              ) : (
                <>
                  Engineering degree student at <strong>ENSEEIHT</strong> &amp; apprentice at{" "}
                  <strong>Liebherr Aerospace Toulouse</strong> within the Energy Department. Specializing in fluid mechanics, energy, and environment.
                </>
              )}
            </p>
          </div>

          <div className="md:col-span-4 flex flex-wrap gap-3 md:justify-end">
            <button
              onClick={() => scrollTo("#projects")}
              className="btn-pill-primary text-xs sm:text-sm"
            >
              {t("Explore projects", "Explorer les projets")}
            </button>
            <button
              onClick={() => scrollTo("#contact")}
              className="btn-pill-secondary text-xs sm:text-sm"
            >
              {t("Let's talk", "Me contacter")}
            </button>
            <a
              href={assetPath(PROFILE.resumePath)}
              download="Clara_Cassan_Resume.pdf"
              className="btn-pill-secondary text-xs sm:text-sm"
            >
              {t("Résumé ↓", "Télécharger le CV ↓")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
