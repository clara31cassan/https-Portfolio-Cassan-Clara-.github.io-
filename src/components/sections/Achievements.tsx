"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";
import { ACHIEVEMENTS, AchievementItem } from "@/lib/data";
import { useLanguage } from "@/lib/language";

export function Achievements() {
  const { language, t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const maxTranslateRef = useRef<number>(1200);
  const activeIndexRef = useRef<number>(0);

  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [scrollTravel, setScrollTravel] = useState(1400);

  const applyScrollPosition = useCallback(() => {
    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return;

    const rect = container.getBoundingClientRect();
    const scrollDist = -rect.top;
    const maxScroll = container.offsetHeight - window.innerHeight;

    const progress =
      maxScroll > 0 ? Math.max(0, Math.min(1, scrollDist / maxScroll)) : 0;

    const translateX = progress * maxTranslateRef.current;
    track.style.transform = `translate3d(-${translateX.toFixed(2)}px, 0, 0)`;

    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
    }

    const totalCards = ACHIEVEMENTS.length;
    const currentIdx = Math.min(
      totalCards - 1,
      Math.max(0, Math.round(progress * (totalCards - 1)))
    );

    if (currentIdx !== activeIndexRef.current) {
      activeIndexRef.current = currentIdx;
      setActiveCardIndex(currentIdx);
    }
  }, []);

  // Measure horizontal track overflow & sync smooth 60fps scroll translation
  useEffect(() => {
    const updateMetrics = () => {
      const track = trackRef.current;
      if (!track) return;
      const viewportWidth = document.documentElement.clientWidth || window.innerWidth;
      const overflow = Math.max(0, track.scrollWidth - viewportWidth);
      maxTranslateRef.current = overflow;
      setScrollTravel(Math.max(900, Math.round(overflow * 1.15)));
      applyScrollPosition();
    };

    let rafId: number | null = null;
    const onScroll = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        applyScrollPosition();
      });
    };

    updateMetrics();

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => updateMetrics())
        : null;

    if (resizeObserver && trackRef.current) {
      resizeObserver.observe(trackRef.current);
    }

    window.addEventListener("resize", updateMetrics, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      window.removeEventListener("resize", updateMetrics);
      window.removeEventListener("scroll", onScroll);
    };
  }, [applyScrollPosition, language]);

  return (
    <section
      id="passions"
      ref={containerRef}
      className="relative bg-[var(--paper)] border-t border-[rgba(13,13,13,0.06)]"
      style={{
        height: `calc(100svh + ${scrollTravel}px)`,
      }}
    >
      {/* Sticky Viewport Container — stays pinned while cards glide horizontally */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden flex flex-col justify-between pt-24 sm:pt-28 pb-8 sm:pb-10">
        {/* Header with Title and Thin Progress Bar */}
        <div className="container-custom w-full shrink-0">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4">
            <div>
              <div className="font-mono-tag mb-2">
                {t("08 — Passions", "08 — Passions")}
              </div>
              <h2 className="heading-display text-3xl sm:text-4xl md:text-5xl text-[#0d0d0d]">
                {t("Passions", "Passions")}
                <span className="font-serif-italic text-[#77756f]">.</span>
              </h2>
            </div>
            <div className="font-mono text-xs text-[#77756f] uppercase tracking-wider">
              {t(
                "[ Scroll to explore personal pursuits ]",
                "[ Défiler pour découvrir mes passions ]"
              )}
            </div>
          </div>

          {/* Thin GPU-accelerated Progress Bar */}
          <div className="w-full h-[2px] bg-[rgba(13,13,13,0.1)] rounded-full overflow-hidden">
            <div
              ref={progressBarRef}
              className="h-full w-full bg-[#0d0d0d] origin-left will-change-transform"
              style={{ transform: "scaleX(0)" }}
            />
          </div>
        </div>

        {/* Horizontal Scrolling Card Track */}
        <div className="relative w-full my-auto py-6 overflow-visible">
          <div
            ref={trackRef}
            className="flex items-stretch gap-6 sm:gap-8 px-[clamp(18px,4vw,64px)] will-change-transform w-max"
            style={{
              transform: "translate3d(0px, 0, 0)",
            }}
          >
            {ACHIEVEMENTS.map((card, idx) => {
              const isNearestCenter = activeCardIndex === idx;

              return (
                <AchievementCard
                  key={card.index}
                  card={card}
                  isNearestCenter={isNearestCenter}
                  language={language}
                />
              );
            })}

            {/* Ending "and counting →" Card */}
            <div
              className="shrink-0 flex items-center justify-center p-8 text-center rounded-[28px] border-2 border-dashed border-[rgba(13,13,13,0.2)] bg-transparent"
              style={{
                width: "clamp(240px, 24vw, 320px)",
                minHeight: "clamp(260px, 36vh, 330px)",
              }}
            >
              <div className="font-serif-italic text-2xl sm:text-3xl text-[#77756f]">
                {t("and counting →", "et plus encore →")}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Status Ticker */}
        <div className="container-custom w-full shrink-0 flex items-center justify-between text-xs font-mono text-[#77756f]">
          <span>
            {t(
              "PERSONAL PURSUITS & ENDURANCE",
              "PASSIONS PERSONNELLES & ENDURANCE"
            )}
          </span>
          <span>{`0${activeCardIndex + 1} / 0${ACHIEVEMENTS.length}`}</span>
        </div>
      </div>
    </section>
  );
}

interface AchievementCardProps {
  card: AchievementItem;
  isNearestCenter: boolean;
  language: "en" | "fr";
}

function AchievementCard({ card, isNearestCenter, language }: AchievementCardProps) {
  const [hasAnimated, setHasAnimated] = useState(false);
  const [displayNumber, setDisplayNumber] = useState(0);

  // Count up easeOutQuart over 1.4s
  useEffect(() => {
    if (isNearestCenter && !hasAnimated) {
      setHasAnimated(true);
      const target = card.statNumber;
      const duration = 1400;
      const startTime = performance.now();

      const easeOutQuart = (x: number): number => 1 - Math.pow(1 - x, 4);

      const frame = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const currentVal = Math.round(target * easeOutQuart(progress));
        setDisplayNumber(currentVal);

        if (progress < 1) {
          requestAnimationFrame(frame);
        }
      };

      requestAnimationFrame(frame);
    }
  }, [isNearestCenter, hasAnimated, card.statNumber]);

  const caption = language === "fr" ? card.captionFr : card.caption;
  const label = language === "fr" ? card.labelFr : card.label;
  const detail = language === "fr" ? card.detailFr : card.detail;
  const suffix = language === "fr" ? (card.statSuffixFr ?? card.statSuffix) : card.statSuffix;
  const statText = language === "fr" ? (card.statTextFr ?? card.statText) : card.statText;

  return (
    <div
      className={`shrink-0 rounded-[28px] bg-[#ffffff] p-7 sm:p-8 flex flex-col justify-between transition-[transform,opacity,box-shadow] duration-500 relative select-none ${
        isNearestCenter
          ? "-translate-y-2.5"
          : "translate-y-0 opacity-85"
      }`}
      style={{
        width: "clamp(300px, 42vw, 540px)",
        minHeight: "clamp(260px, 36vh, 330px)",
        boxShadow: isNearestCenter
          ? `0 28px 55px -15px ${card.glowColor}, 0 10px 30px rgba(0,0,0,0.06)`
          : "0 10px 25px rgba(0,0,0,0.04)",
      }}
    >
      {/* Top: Logo Tile + Index */}
      <div className="flex items-center justify-between mb-5">
        <div className="relative">
          {/* Soft Brand Glow */}
          <div
            className="absolute inset-0 rounded-2xl blur-lg pointer-events-none transition-opacity duration-500"
            style={{
              backgroundColor: card.glowColor,
              opacity: isNearestCenter ? 0.9 : 0.3,
            }}
          />
          <div className="relative w-[68px] h-[68px] rounded-2xl bg-[#f4f2ee] border border-[rgba(13,13,13,0.06)] flex items-center justify-center font-bold text-xs font-mono uppercase text-[#0d0d0d] shadow-sm">
            {card.platform}
          </div>
        </div>

        <span className="font-mono text-xs text-[#a9a6a0] tracking-widest font-semibold">
          {card.index}
        </span>
      </div>

      {/* Bottom Content Area: Full Details on Left, Compact Badge on Right */}
      <div className="flex items-end justify-between gap-5 mt-auto">
        <div className="flex-1 min-w-0">
          <div className="font-mono text-[10px] uppercase tracking-wider text-[#77756f] mb-1">
            {caption}
          </div>
          <h3 className="text-base sm:text-lg font-bold tracking-tight text-[#0d0d0d] leading-snug">
            {label}
          </h3>
          <p className="text-xs text-[#77756f] mt-1.5 leading-relaxed">
            {detail}
          </p>
        </div>

        {/* Compact Animated Number or Stat Text */}
        <div className="text-right shrink-0 pl-2">
          <div className="heading-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0d0d0d] leading-none">
            {statText ? (
              statText
            ) : (
              <>
                {card.statPrefix ?? ""}
                {hasAnimated ? displayNumber : 0}
                {suffix ?? ""}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
