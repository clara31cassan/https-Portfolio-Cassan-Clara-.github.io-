"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { MOBILITY } from "@/lib/data";
import { useLanguage } from "@/lib/language";

interface ScrollableBubbleProps {
  children: React.ReactNode;
  resetTrigger?: any;
}

function ScrollableBubble({ children, resetTrigger }: ScrollableBubbleProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [thumbState, setThumbState] = useState({ topPx: 0, heightPx: 60, isVisible: false });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartY = useRef(0);
  const dragStartScrollTop = useRef(0);

  const updateThumb = useCallback(() => {
    const content = contentRef.current;
    const track = trackRef.current;
    if (!content || !track) return;

    const { scrollTop, scrollHeight, clientHeight } = content;
    const trackHeight = track.clientHeight;

    if (scrollHeight <= clientHeight || trackHeight === 0) {
      setThumbState({ topPx: 0, heightPx: trackHeight, isVisible: false });
      return;
    }

    const minThumbHeight = 44;
    const computedThumbHeight = Math.max((clientHeight / scrollHeight) * trackHeight, minThumbHeight);
    const maxScroll = scrollHeight - clientHeight;
    const scrollRatio = Math.max(0, Math.min(1, scrollTop / maxScroll));
    const maxThumbTop = trackHeight - computedThumbHeight;
    const topPx = scrollRatio * maxThumbTop;

    setThumbState({
      topPx,
      heightPx: computedThumbHeight,
      isVisible: true,
    });
  }, []);

  // Reset to top when resetTrigger (tab or flip) changes
  useEffect(() => {
    const content = contentRef.current;
    if (content) {
      content.scrollTop = 0;
    }
    const timer = setTimeout(updateThumb, 50);
    return () => clearTimeout(timer);
  }, [resetTrigger, updateThumb]);

  // Keep thumb updated on window resize
  useEffect(() => {
    updateThumb();
    window.addEventListener("resize", updateThumb);
    return () => window.removeEventListener("resize", updateThumb);
  }, [updateThumb]);

  const handleTrackClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    const track = trackRef.current;
    const content = contentRef.current;
    if (!track || !content) return;

    const rect = track.getBoundingClientRect();
    const clickY = e.clientY - rect.top;
    const trackHeight = track.clientHeight;
    const thumbH = thumbState.heightPx;
    const maxThumbTop = trackHeight - thumbH;

    if (maxThumbTop <= 0) return;

    const targetThumbTop = Math.max(0, Math.min(maxThumbTop, clickY - thumbH / 2));
    const maxScroll = content.scrollHeight - content.clientHeight;
    const targetScrollTop = (targetThumbTop / maxThumbTop) * maxScroll;

    content.scrollTo({ top: targetScrollTop, behavior: "smooth" });
  };

  const handleThumbMouseDown = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setIsDragging(true);
    dragStartY.current = e.clientY;
    if (contentRef.current) {
      dragStartScrollTop.current = contentRef.current.scrollTop;
    }
  };

  useEffect(() => {
    if (!isDragging) return;

    const handleMouseMove = (e: MouseEvent) => {
      const content = contentRef.current;
      const track = trackRef.current;
      if (!content || !track) return;

      const deltaY = e.clientY - dragStartY.current;
      const trackHeight = track.clientHeight;
      const maxThumbTop = trackHeight - thumbState.heightPx;
      const maxScroll = content.scrollHeight - content.clientHeight;

      if (maxThumbTop <= 0 || maxScroll <= 0) return;

      const scrollPerPixel = maxScroll / maxThumbTop;
      content.scrollTop = dragStartScrollTop.current + deltaY * scrollPerPixel;
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging, thumbState.heightPx]);

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      onPointerDown={(e) => e.stopPropagation()}
      className="flex items-stretch gap-3 w-full"
    >
      {/* The Single Unified Bubble containing the text */}
      <div
        ref={contentRef}
        onScroll={updateThumb}
        className="flex-1 bg-[rgba(244,242,238,0.7)] p-5 sm:p-6 rounded-2xl border border-[rgba(13,13,13,0.08)] space-y-3.5 text-xs sm:text-[13.5px] leading-relaxed text-[#2a2a2a] shadow-inner max-h-[290px] sm:max-h-[310px] overflow-y-auto select-text [scrollbar-width:none] [-ms-overflow-style:none]"
        style={{ scrollbarWidth: "none" }}
      >
        {children}
      </div>

      {/* Dedicated Visible Scrollbar Track & Thumb to the right of the bubble */}
      <div
        ref={trackRef}
        onClick={handleTrackClick}
        className="w-3 sm:w-3.5 bg-[rgba(13,13,13,0.08)] hover:bg-[rgba(13,13,13,0.12)] rounded-full relative cursor-pointer my-1 transition-colors select-none shrink-0 border border-[rgba(13,13,13,0.04)]"
        title="Barre de défilement (Glisser ou cliquer pour faire défiler)"
        role="scrollbar"
        aria-orientation="vertical"
      >
        {thumbState.isVisible && (
          <div
            onMouseDown={handleThumbMouseDown}
            className={`w-full rounded-full bg-[#0d0d0d] shadow-sm transition-all cursor-grab active:cursor-grabbing border border-[rgba(255,255,255,0.8)] ${
              isDragging ? "bg-[#000000] scale-x-110" : "hover:bg-[#3a3a3a]"
            }`}
            style={{
              height: `${thumbState.heightPx}px`,
              transform: `translateY(${thumbState.topPx}px)`,
              top: 0,
              position: "absolute",
            }}
          />
        )}
      </div>
    </div>
  );
}

export function Mobility() {
  const { language, t } = useLanguage();
  const [flipped, setFlipped] = useState(false);
  const [activeTab, setActiveTab] = useState<string>("opt-1");

  const handleCardClick = (e: React.MouseEvent) => {
    // Only flip if not clicking a button, link, or scrollable bubble inside the card
    const target = e.target as HTMLElement;
    if (
      target.closest("button") ||
      target.closest("a") ||
      target.closest('[role="scrollbar"]')
    ) {
      return;
    }
    setFlipped(!flipped);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      // Don't flip on space if focused on a button
      const target = e.target as HTMLElement;
      if (target.tagName.toLowerCase() === "button") return;
      e.preventDefault();
      setFlipped(!flipped);
    }
  };

  const opt1 = MOBILITY.internationalAspirations.options[0];
  const opt2 = MOBILITY.internationalAspirations.options[1];

  return (
    <section id="mobility" className="section-padding bg-[var(--paper)] border-t border-[rgba(13,13,13,0.06)] relative overflow-hidden">
      <div className="container-custom">
        {/* Section Header */}
        <div className="mb-14 rv">
          <div className="font-mono-tag mb-3">
            {t("05 — Mobility", "05 — Mobilité")}
          </div>
          <h2 className="heading-display text-4xl sm:text-5xl md:text-6xl text-[#0d0d0d]">
            {t("Language skills and international ", "Compétences linguistiques & ")}
            <span className="font-serif-italic text-[#77756f]">
              {t("aspirations.", "mobilité.")}
            </span>
          </h2>
          <p className="mt-3 text-sm text-[#77756f] max-w-2xl">
            {t(
              "Linguistic proficiencies and readiness for worldwide academic & industrial aerospace opportunities.",
              "Compétences linguistiques et préparation aux opportunités académiques et industrielles à l'international."
            )}
          </p>
        </div>

        {/* Boarding Pass Container with 3D Flip (Enlarged for full text visibility) */}
        <div className="flex justify-center w-full py-4 rv">
          <div
            onClick={handleCardClick}
            onKeyDown={handleKeyDown}
            tabIndex={0}
            role="button"
            aria-label={t(
              "International Boarding Pass. Click to flip and view mobility options.",
              "Carte d'embarquement internationale. Cliquez pour retourner et voir les options."
            )}
            className="w-full max-w-[1020px] cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#0d0d0d] rounded-[30px] [perspective:1400px]"
          >
            {/* 3D Card flipper */}
            <div
              className={`relative w-full min-h-[680px] sm:min-h-[640px] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] [transform-style:preserve-3d] ${
                flipped ? "[transform:rotateY(180deg)]" : ""
              }`}
            >
              {/* ==================== FRONT OF BOARDING PASS ==================== */}
              <div className="absolute inset-0 w-full h-full rounded-[30px] bg-[#ffffff] border border-[rgba(13,13,13,0.12)] shadow-[0_20px_45px_-12px_rgba(0,0,0,0.08)] flex flex-col justify-between overflow-hidden [backface-visibility:hidden]">
                {/* Top Airline Header Bar */}
                <div className="bg-[#0d0d0d] text-[#ffffff] px-6 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(13,13,13,0.1)]">
                  <div className="flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#ffffff] animate-pulse" />
                    <span className="font-mono text-xs font-bold tracking-widest uppercase">
                      {t("BOARDING PASS · AEROSPACE MOBILITY", "CARTE D'EMBARQUEMENT · MOBILITÉ AÉRO")}
                    </span>
                  </div>
                  <div className="font-mono text-[11px] text-[#a9a6a0] tracking-wider uppercase">
                    PASSENGER: CASSAN / CLARA
                  </div>
                </div>

                {/* Main Body: Left (Languages) + Divider + Right (Mobility) */}
                <div className="grid grid-cols-1 md:grid-cols-12 flex-1 p-6 sm:p-9 gap-7 sm:gap-0 items-stretch">
                  {/* Left Column: 3 Spoken Languages (levels only) */}
                  <div className="md:col-span-5 md:pr-8 flex flex-col justify-between">
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-widest text-[#77756f] mb-4 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#0d0d0d]" />
                        <span>{t("SPOKEN LANGUAGES", "LANGUES PARLÉES")}</span>
                      </div>

                      <div className="space-y-4">
                        {MOBILITY.languages.map((item) => (
                          <div
                            key={item.code}
                            className="p-4 rounded-2xl bg-[#f8f8f7] border border-[rgba(13,13,13,0.06)] flex items-center justify-between shadow-sm"
                          >
                            <div className="flex items-center gap-3.5">
                              <span className="w-9 h-9 rounded-xl bg-[#0d0d0d] text-[#ffffff] font-mono text-xs font-bold flex items-center justify-center">
                                {item.code}
                              </span>
                              <div>
                                <h4 className="font-bold text-sm text-[#0d0d0d]">
                                  {language === "fr" ? item.languageFr : item.language}
                                </h4>
                                <p className="font-mono text-[11px] text-[#77756f]">
                                  {language === "fr" ? item.levelFr : item.level}
                                </p>
                              </div>
                            </div>
                            <span className="font-mono text-[9px] uppercase px-2.5 py-1 rounded-full bg-[#ffffff] border border-[rgba(13,13,13,0.1)] text-[#3a3a3a] font-semibold">
                              {language === "fr" ? item.badgeFr : item.badge}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5 pt-3 border-t border-[rgba(13,13,13,0.06)] font-mono text-[10.5px] text-[#77756f]">
                      ENSEEIHT · MF2E LANGUAGE CERTIFICATION
                    </div>
                  </div>

                  {/* Vertical Perforated Tear Line (hidden on mobile) */}
                  <div className="hidden md:flex flex-col items-center justify-between relative px-2">
                    <div className="w-5 h-5 -mt-10 rounded-full bg-[var(--paper)] border border-[rgba(13,13,13,0.12)] -mb-2.5 z-10" />
                    <div className="w-[1px] h-full border-r border-dashed border-[rgba(13,13,13,0.25)]" />
                    <div className="w-5 h-5 -mb-10 rounded-full bg-[var(--paper)] border border-[rgba(13,13,13,0.12)] -mt-2.5 z-10" />
                  </div>

                  {/* Right Column: International Mobility Requirement & Statement */}
                  <div className="md:col-span-6 md:pl-8 flex flex-col justify-between">
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-widest text-[#77756f] mb-3.5 flex items-center justify-between">
                        <span>{t("INTERNATIONAL MOBILITY", "MOBILITÉ INTERNATIONALE")}</span>
                        <span className="text-[#0d0d0d] font-bold">STAGE 9 SEMAINES MIN.</span>
                      </div>

                      {/* Flight Route Badging */}
                      <div className="flex items-center justify-between bg-[#0d0d0d] text-[#ffffff] p-4 rounded-2xl mb-4">
                        <div>
                          <div className="font-mono text-[9.5px] text-[#a9a6a0]">FROM</div>
                          <div className="font-bold text-xl sm:text-2xl font-mono">TLS</div>
                          <div className="text-[11px] text-[#d1d1d1]">Toulouse, FR</div>
                        </div>

                        <div className="flex flex-col items-center px-3">
                          <span className="text-lg">✈</span>
                          <span className="w-16 sm:w-24 h-[1px] bg-dashed border-b border-dashed border-[#77756f] my-1" />
                          <span className="font-mono text-[8.5px] text-[#a9a6a0] uppercase">STAGE ENSEEIHT</span>
                        </div>

                        <div className="text-right">
                          <div className="font-mono text-[9.5px] text-[#a9a6a0]">TO</div>
                          <div className="font-bold text-xl sm:text-2xl font-mono">INTL</div>
                          <div className="text-[11px] text-[#d1d1d1]">Worldwide</div>
                        </div>
                      </div>

                      {/* Explicit statement requested by user */}
                      <div className="p-5 rounded-2xl bg-[rgba(244,242,238,0.75)] border border-[rgba(13,13,13,0.06)]">
                        <p className="text-xs sm:text-[13.5px] text-[#0d0d0d] leading-relaxed">
                          {language === "fr"
                            ? MOBILITY.internationalAspirations.statementFr
                            : MOBILITY.internationalAspirations.statement}
                        </p>
                      </div>
                    </div>

                    {/* Small prompt to flip */}
                    <div className="mt-5 pt-3.5 border-t border-[rgba(13,13,13,0.08)] flex items-center justify-between">
                      <span className="font-mono text-[10px] sm:text-[11px] text-[#77756f]">
                        GATE: ENSEEIHT · SEAT: 01A
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setFlipped(true);
                        }}
                        className="font-mono text-[11px] font-bold text-[#0d0d0d] flex items-center gap-1.5 hover:underline"
                      >
                        <span>
                          {language === "fr"
                            ? "↻ Retourner pour voir les 2 possibilités"
                            : "↻ Flip card to view the 2 possibilities"}
                        </span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Bottom Barcode Strip */}
                <div className="px-8 py-3.5 bg-[#f8f8f7] border-t border-[rgba(13,13,13,0.08)] flex items-center justify-between">
                  <div className="flex items-end gap-[2px] h-6 opacity-70">
                    {[2, 1, 3, 1, 4, 1, 2, 3, 2, 1, 3, 4, 1, 2, 4, 1, 3, 2, 1, 4, 2, 1, 3].map(
                      (w, i) => (
                        <div
                          key={i}
                          className="bg-[#0d0d0d] h-full"
                          style={{ width: `${w}px` }}
                        />
                      )
                    )}
                  </div>
                  <span className="font-mono text-[10px] text-[#77756f] tracking-widest uppercase hidden sm:inline">
                    CC-2026-INTL-MOBILITY · 2 POSSIBILITIES
                  </span>
                </div>
              </div>

              {/* ==================== BACK OF BOARDING PASS ==================== */}
              <div className="absolute inset-0 w-full h-full rounded-[30px] bg-[#ffffff] border border-[rgba(13,13,13,0.12)] shadow-[0_20px_45px_-12px_rgba(0,0,0,0.08)] flex flex-col justify-between overflow-hidden [transform:rotateY(180deg)] [backface-visibility:hidden]">
                {/* Back Top Header */}
                <div className="bg-[#0d0d0d] text-[#ffffff] px-6 sm:px-8 py-4 flex items-center justify-between border-b border-[rgba(13,13,13,0.1)]">
                  <div className="font-mono text-xs font-bold tracking-widest uppercase">
                    {t(
                      "INTERNATIONAL MOBILITY OPTIONS",
                      "POSSIBILITÉS DE MOBILITÉ À L'ÉTRANGER"
                    )}
                  </div>
                  <div className="font-mono text-[11px] text-[#a9a6a0]">
                    PASSENGER: CLARA CASSAN
                  </div>
                </div>

                {/* Back Body: Interactive Option Selector Tabs + Content Container */}
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-4 overflow-hidden">
                  {/* Option Tabs */}
                  <div className="flex items-center gap-2.5 border-b border-[rgba(13,13,13,0.08)] pb-3.5">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveTab("opt-1");
                      }}
                      className={`px-4 py-2 rounded-full text-xs font-mono font-bold transition-all ${
                        activeTab === "opt-1"
                          ? "bg-[#0d0d0d] text-[#ffffff] shadow-sm"
                          : "bg-[#f4f2ee] text-[#77756f] hover:text-[#0d0d0d]"
                      }`}
                    >
                      {language === "fr"
                        ? "Possibilité 01 : Groupe Liebherr"
                        : "Possibility 01: Liebherr Group"}
                    </button>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveTab("opt-2");
                      }}
                      className={`px-4 py-2 rounded-full text-xs font-mono font-bold transition-all ${
                        activeTab === "opt-2"
                          ? "bg-[#0d0d0d] text-[#ffffff] shadow-sm"
                          : "bg-[#f4f2ee] text-[#77756f] hover:text-[#0d0d0d]"
                      }`}
                    >
                      {language === "fr"
                        ? "Possibilité 02 : Univ. Buenos Aires (FIUBA)"
                        : "Possibility 02: Univ. of Buenos Aires (FIUBA)"}
                    </button>
                  </div>

                  {/* Active Tab Panel with Dedicated Scrollbar directly to the right of the bubble */}
                  <div className="flex-1 overflow-hidden">
                    {activeTab === "opt-1" ? (
                      /* Option 01: Complete Liebherr Content */
                      <div className="space-y-3 text-left h-full flex flex-col justify-between">
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                            <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[#0d0d0d]">
                              {language === "fr" ? opt1.titleFr : opt1.title}
                            </h3>
                            <span className="font-mono text-[10px] uppercase px-3 py-1 rounded-full bg-[#f4f2ee] text-[#0d0d0d] font-semibold border border-[rgba(13,13,13,0.08)]">
                              {language === "fr" ? opt1.subtitleFr : opt1.subtitle}
                            </span>
                          </div>

                          {/* Potential Destinations Pills */}
                          <div className="flex flex-wrap items-center gap-1.5 pb-2.5">
                            <span className="font-mono text-[10px] text-[#77756f] uppercase mr-1">
                              {t("Potential Destinations:", "Destinations envisagées :")}
                            </span>
                            {(language === "fr" ? opt1.destinationsFr : opt1.destinations)?.map(
                              (dest) => (
                                <span
                                  key={dest}
                                  className="px-2.5 py-0.5 rounded-full bg-[#f8f8f7] border border-[rgba(13,13,13,0.1)] font-mono text-[10.5px] font-semibold text-[#0d0d0d]"
                                >
                                  {dest}
                                </span>
                              )
                            )}
                          </div>
                        </div>

                        {/* Single unified bubble + Dedicated physical scrollbar à droite */}
                        <ScrollableBubble resetTrigger={`${flipped}-${activeTab}`}>
                          {(language === "fr" ? opt1.paragraphsFr : opt1.paragraphs).map(
                            (paragraph, idx) => (
                              <p key={idx}>{paragraph}</p>
                            )
                          )}
                        </ScrollableBubble>
                      </div>
                    ) : (
                      /* Option 02: Complete Independent Internship Content */
                      <div className="space-y-3 text-left h-full flex flex-col justify-between">
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                            <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[#0d0d0d]">
                              {language === "fr" ? opt2.titleFr : opt2.title}
                            </h3>
                            <span className="font-mono text-[10px] uppercase px-3 py-1 rounded-full bg-[#f4f2ee] text-[#0d0d0d] font-semibold border border-[rgba(13,13,13,0.08)]">
                              {language === "fr" ? opt2.subtitleFr : opt2.subtitle}
                            </span>
                          </div>

                          {/* Destination Pill */}
                          <div className="flex flex-wrap items-center gap-1.5 pb-2.5">
                            <span className="font-mono text-[10px] text-[#77756f] uppercase mr-1">
                              {t("Target Destination:", "Destination ciblée :")}
                            </span>
                            {(language === "fr" ? opt2.destinationsFr : opt2.destinations)?.map(
                              (dest) => (
                                <span
                                  key={dest}
                                  className="px-2.5 py-0.5 rounded-full bg-[#f8f8f7] border border-[rgba(13,13,13,0.1)] font-mono text-[10.5px] font-semibold text-[#0d0d0d]"
                                >
                                  {dest}
                                </span>
                              )
                            )}
                          </div>
                        </div>

                        {/* Single unified bubble + Dedicated physical scrollbar à droite */}
                        <ScrollableBubble resetTrigger={`${flipped}-${activeTab}`}>
                          {(language === "fr" ? opt2.paragraphsFr : opt2.paragraphs).map(
                            (paragraph, idx) => (
                              <p key={idx}>{paragraph}</p>
                            )
                          )}
                        </ScrollableBubble>
                      </div>
                    )}
                  </div>

                  {/* Back Footer Controls */}
                  <div className="pt-3.5 border-t border-[rgba(13,13,13,0.08)] flex items-center justify-between">
                    <span className="font-mono text-[10px] text-[#77756f] uppercase">
                      ENSEEIHT AEROSPACE · INTERNATIONAL RELATIONS
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setFlipped(false);
                      }}
                      className="font-mono text-[11px] font-bold text-[#0d0d0d] flex items-center gap-1.5 hover:underline"
                    >
                      <span>
                        {language === "fr"
                          ? "↺ Retourner au recto"
                          : "↺ Flip back to front"}
                      </span>
                    </button>
                  </div>
                </div>

                {/* Back Barcode Bottom */}
                <div className="px-8 py-3.5 bg-[#f8f8f7] border-t border-[rgba(13,13,13,0.08)] flex items-center justify-between">
                  <div className="flex items-end gap-[2px] h-6 opacity-70">
                    {[1, 3, 2, 4, 1, 2, 3, 1, 4, 2, 1, 3, 2, 4, 1, 2, 3, 4, 1, 2].map(
                      (w, i) => (
                        <div
                          key={i}
                          className="bg-[#0d0d0d] h-full"
                          style={{ width: `${w}px` }}
                        />
                      )
                    )}
                  </div>
                  <span className="font-mono text-[10px] text-[#77756f] tracking-widest uppercase">
                    CONFIRMED · ENSEEIHT FLIGHT STAMP
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
