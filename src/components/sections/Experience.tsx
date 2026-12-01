"use client";

import React, { useRef, useState, useEffect } from "react";
import { TIMELINE } from "@/lib/data";
import { useLanguage } from "@/lib/language";

export function Experience() {
  const { language, t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const [timelineProgress, setTimelineProgress] = useState(0);

  // Track scroll progress specifically through this section to draw the spine
  useEffect(() => {
    const handleScroll = () => {
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Section starts entering view
      const start = rect.top - windowHeight * 0.7;
      const totalHeight = rect.height;
      const progress = Math.max(0, Math.min(1, -start / (totalHeight - windowHeight * 0.4)));

      setTimelineProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section id="experience" ref={sectionRef} className="section-padding bg-[var(--paper)] relative">
      <div className="container-custom">
        {/* Section Header: "Education and experience." without "as one path" and without subtitle */}
        <div className="mb-14 rv">
          <div className="font-mono-tag mb-3">
            {t("06 — Career", "06 — Parcours")}
          </div>
          <h2 className="heading-display text-4xl sm:text-5xl md:text-6xl text-[#0d0d0d]">
            {t("Education and ", "Formation et ")}
            <span className="font-serif-italic text-[#77756f]">
              {t("experience.", "expérience.")}
            </span>
          </h2>
        </div>

        {/* Timeline Path Container */}
        <div className="relative max-w-3xl mx-auto pl-8 sm:pl-12">
          {/* Background Pale Spine */}
          <div className="absolute left-2.5 sm:left-3.5 top-2 bottom-2 w-[2px] bg-[rgba(13,13,13,0.1)] -translate-x-1/2" />

          {/* Active Ink Spine (Draws dynamically with scroll progress) */}
          <div
            className="absolute left-2.5 sm:left-3.5 top-2 w-[2px] bg-[#0d0d0d] -translate-x-1/2 origin-top transition-transform duration-75 ease-out"
            style={{
              height: "calc(100% - 16px)",
              transform: `scaleY(${timelineProgress})`,
            }}
          />

          {/* Timeline Stops */}
          <div className="space-y-12">
            {TIMELINE.map((item, index) => {
              // Threshold for lighting up this stop
              const threshold = (index + 0.5) / (TIMELINE.length + 1);
              const isReached = timelineProgress >= threshold;

              return (
                <div key={index} className="relative group">
                  {/* Spine Node / Dot */}
                  <div
                    className={`absolute -left-8 sm:-left-12 top-1.5 w-5 h-5 rounded-full border-2 transition-all duration-500 flex items-center justify-center ${
                      isReached
                        ? "border-[#0d0d0d] bg-[#ffffff] shadow-sm scale-110"
                        : "border-[rgba(13,13,13,0.2)] bg-[#f4f2ee]"
                    }`}
                  >
                    <div
                      className={`w-2 h-2 rounded-full transition-all duration-400 ${
                        isReached ? "bg-[#0d0d0d]" : "bg-transparent"
                      }`}
                    />
                  </div>

                  {/* Stop Content Card */}
                  <div
                    className={`card-surface p-6 sm:p-7 transition-all duration-500 ${
                      isReached ? "opacity-100 translate-y-0" : "opacity-60 translate-y-2"
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                      <span className="font-mono text-xs font-bold text-[#0d0d0d] tracking-wider uppercase">
                        {item.year}
                      </span>
                      <span className="font-mono text-[10px] tracking-widest uppercase px-2.5 py-0.5 rounded-full bg-[rgba(13,13,13,0.05)] text-[#77756f]">
                        {language === "fr" ? item.typeFr : item.type}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold tracking-tight text-[#0d0d0d]">
                      {language === "fr" ? item.titleFr : item.title}
                    </h3>

                    <div className="text-xs font-semibold text-[#77756f] mt-1 mb-3">
                      {language === "fr" ? item.placeFr : item.place}
                    </div>

                    <p className="text-xs sm:text-sm text-[#3a3a3a] leading-relaxed">
                      {language === "fr" ? item.detailFr : item.detail}
                    </p>
                  </div>
                </div>
              );
            })}

            {/* End Dashed Card: "Next — Your team?" */}
            <div className="relative group pt-4">
              {/* Spine Node */}
              <div
                className={`absolute -left-8 sm:-left-12 top-6 w-5 h-5 rounded-full border-2 transition-all duration-500 flex items-center justify-center ${
                  timelineProgress > 0.95
                    ? "border-[#0d0d0d] bg-[#0d0d0d] text-[#ffffff]"
                    : "border-dashed border-[#77756f] bg-transparent"
                }`}
              >
                <span className="text-[10px] font-bold">→</span>
              </div>

              <div className="border-2 border-dashed border-[rgba(13,13,13,0.25)] rounded-[26px] p-6 sm:p-8 text-center bg-transparent hover:border-[#0d0d0d] transition-colors duration-300">
                <div className="font-mono text-xs uppercase tracking-widest text-[#77756f] mb-1">
                  {t("Future Horizon", "Perspectives")}
                </div>
                <h3 className="text-2xl font-bold text-[#0d0d0d] mb-2">
                  {t("Next — Your team?", "Prochaine étape — Votre équipe ?")}
                </h3>
                <p className="text-xs sm:text-sm text-[#77756f] max-w-md mx-auto mb-4">
                  {t(
                    "Seeking high-impact aerospace engineering apprenticeships and aerodynamics opportunities in aeronautics and fluid dynamics.",
                    "À la recherche d'opportunités à fort impact en ingénierie aérospatiale, aérodynamique et mécanique des fluides."
                  )}
                </p>
                <a
                  href="#contact"
                  className="btn-pill-primary text-xs inline-flex"
                >
                  {t("Start a conversation →", "Initier un échange →")}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
