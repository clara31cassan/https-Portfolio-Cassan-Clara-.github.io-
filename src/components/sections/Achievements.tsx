"use client";

import React, { useRef, useState, useEffect } from "react";
import { ACHIEVEMENTS, AchievementItem } from "@/lib/data";
import { useLanguage } from "@/lib/language";

export function Achievements() {
  const { language, t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [maxTranslate, setMaxTranslate] = useState(1200);

  // Manage horizontal scroll via sticky container
  useEffect(() => {
    const updateMetrics = () => {
      if (trackRef.current) {
        const overflow = Math.max(0, trackRef.current.scrollWidth - window.innerWidth + 48);
        setMaxTranslate(overflow);
      }
    };

    const handleScroll = () => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const scrollDist = -rect.top;
      const maxScroll = container.offsetHeight - window.innerHeight;

      if (maxScroll > 0) {
        const progress = Math.max(0, Math.min(1, scrollDist / maxScroll));
        setScrollProgress(progress);

        // Compute which card is nearest the center
        const totalCards = ACHIEVEMENTS.length;
        const currentIdx = Math.min(
          totalCards - 1,
          Math.max(0, Math.round(progress * (totalCards - 1)))
        );
        setActiveCardIndex(currentIdx);
      }
    };

    updateMetrics();
    window.addEventListener("resize", updateMetrics, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener("resize", updateMetrics);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <section
      id="passions"
      ref={containerRef}
      className="relative bg-[var(--paper)]"
      style={{
        // 100vh plus travel distance for smooth horizontal scrolling across 4 cards
        height: "calc(100vh + 1800px)",
      }}
    >
      {/* Sticky Viewport Container */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden flex flex-col justify-between py-12">
        {/* Header with Title and Thin Progress Bar */}
        <div className="container-custom w-full">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-4">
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

          {/* Thin Progress Bar */}
          <div className="w-full h-[2px] bg-[rgba(13,13,13,0.1)] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#0d0d0d] transition-all duration-75 ease-out origin-left"
              style={{ width: `${scrollProgress * 100}%` }}
            />
          </div>
        </div>

        {/* Horizontal Scrolling Card Track */}
        <div className="relative w-full my-auto py-6 overflow-visible">
          <div
            ref={trackRef}
            className="flex items-stretch gap-6 sm:gap-8 px-[clamp(18px,4vw,64px)] will-change-transform w-max"
            style={{
              transform: `translateX(-${scrollProgress * maxTranslate}px)`,
              transition: "transform 0.1s linear",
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
                width: "clamp(260px, 25vw, 340px)",
                minHeight: "clamp(280px, 38vh, 330px)",
              }}
            >
              <div className="font-serif-italic text-2xl sm:text-3xl text-[#77756f]">
                {t("and counting →", "et plus encore →")}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Status Ticker */}
        <div className="container-custom w-full flex items-center justify-between text-xs font-mono text-[#77756f]">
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
      className={`shrink-0 rounded-[28px] bg-[#ffffff] p-7 sm:p-8 flex flex-col justify-between transition-all duration-500 relative select-none ${
        isNearestCenter
          ? "-translate-y-3 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.14)]"
          : "translate-y-0 shadow-[0_12px_30px_-10px_rgba(0,0,0,0.05)] opacity-85"
      }`}
      style={{
        width: "clamp(340px, 42vw, 560px)",
        minHeight: "clamp(280px, 38vh, 330px)",
        boxShadow: isNearestCenter
          ? `0 28px 55px -15px ${card.glowColor}, 0 10px 30px rgba(0,0,0,0.06)`
          : "0 10px 25px rgba(0,0,0,0.04)",
      }}
    >
      {/* Top: 72px Logo Tile + Index */}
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
