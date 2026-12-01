"use client";

import React from "react";
import { ENGAGEMENTS } from "@/lib/data";
import { useLanguage } from "@/lib/language";

export function Certifications() {
  const { language, t } = useLanguage();

  return (
    <section id="engagement" className="py-20 md:py-28 bg-[#ffffff] border-y border-[rgba(13,13,13,0.1)] relative">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Sticky Heading & Count */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 rv">
            <div className="font-mono-tag mb-3">
              {t("04 — Engagement", "04 — Engagement")}
            </div>
            <h2 className="heading-display text-4xl sm:text-5xl text-[#0d0d0d] mb-4">
              {t("Community and civic ", "Engagement citoyen & ")}
              <span className="font-serif-italic text-[#77756f]">
                {t("involvement.", "sociétal.")}
              </span>
            </h2>
            <p className="text-xs font-mono uppercase tracking-widest text-[#77756f]">
              {ENGAGEMENTS.length.toString().padStart(2, "0")}{" "}
              {t("Key Initiatives · Social & Environmental Impact", "Initiatives Clés · Impact Social & Environnemental")}
            </p>
          </div>

          {/* Right: Numbered List with Ink-Flood on Hover/Focus */}
          <div className="lg:col-span-8 divide-y divide-[rgba(13,13,13,0.08)]">
            {ENGAGEMENTS.map((item) => {
              const itemTitle = language === "fr" ? item.titleFr : item.title;
              const itemIssuer = language === "fr" ? item.issuerFr : item.issuer;
              const itemTag = language === "fr" ? item.tagFr : item.tag;
              const itemYear = language === "fr" ? item.yearFr : item.year;
              const itemDetail = language === "fr" ? item.detailFr : item.detail;
              const itemPoints = language === "fr" ? item.pointsFr : item.points;

              return (
                <div
                  key={item.number}
                  tabIndex={0}
                  className="group relative overflow-hidden py-7 px-6 sm:px-8 cursor-pointer rounded-2xl transition-colors duration-400 focus-visible:outline-none"
                >
                  {/* Ink Flood Background (scaleX 0 -> 1 on hover) */}
                  <span
                    className="absolute inset-0 bg-[#0d0d0d] rounded-2xl -z-10 origin-left scale-x-0 group-hover:scale-x-100 group-focus:scale-x-100 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    aria-hidden="true"
                  />

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10 transition-colors duration-300 group-hover:text-[#ffffff] group-focus:text-[#ffffff]">
                    <div className="flex items-start sm:items-center gap-5">
                      <span className="font-mono text-sm text-[#77756f] group-hover:text-[#a9a6a0] group-focus:text-[#a9a6a0]">
                        {item.number}
                      </span>
                      <div>
                        <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[#0d0d0d] group-hover:text-[#ffffff] group-focus:text-[#ffffff]">
                          {itemTitle}
                        </h3>
                        <div className="flex flex-wrap items-center gap-2 mt-1 text-xs text-[#77756f] group-hover:text-[#d1d1d1] group-focus:text-[#d1d1d1]">
                          <span>{itemIssuer}</span>
                          <span>•</span>
                          <span className="font-medium text-[#0d0d0d] group-hover:text-[#ffffff] group-focus:text-[#ffffff]">
                            {itemTag}
                          </span>
                          <span>•</span>
                          <span>{itemYear}</span>
                        </div>
                      </div>
                    </div>

                    {/* Sliding Arrow ↗ */}
                    <div className="flex items-center gap-2 text-sm font-mono font-medium">
                      <span className="text-xs opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 group-focus:opacity-100 group-focus:translate-x-0 transition-all duration-300 hidden sm:inline">
                        {t("Read more", "En savoir plus")}
                      </span>
                      <span className="w-9 h-9 rounded-full border border-[rgba(13,13,13,0.15)] group-hover:border-[#ffffff] group-focus:border-[#ffffff] flex items-center justify-center transform group-hover:translate-x-1 group-focus:translate-x-1 transition-transform duration-300">
                        ↗
                      </span>
                    </div>
                  </div>

                  <div className="mt-3 text-xs sm:text-[13px] leading-relaxed text-[#77756f] group-hover:text-[#e0e0e0] group-focus:text-[#e0e0e0] max-w-2xl transition-colors duration-300 relative z-10 sm:pl-10 space-y-2.5">
                    <p>{itemDetail}</p>
                    {itemPoints && itemPoints.length > 0 && (
                      <ul className="space-y-1.5 pt-1">
                        {itemPoints.map((pt, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#0d0d0d] group-hover:bg-[#ffffff] group-focus:bg-[#ffffff] shrink-0 transition-colors duration-300" />
                            <span>
                              <strong className="font-semibold text-[#0d0d0d] group-hover:text-[#ffffff] group-focus:text-[#ffffff] transition-colors duration-300">
                                {pt.label}{language === "fr" ? " :" : ":"}
                              </strong>{" "}
                              {pt.text}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
