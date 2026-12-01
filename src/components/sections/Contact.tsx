"use client";

import React, { useState } from "react";
import { PROFILE } from "@/lib/data";
import { useScroll } from "@/lib/scroll";
import { useLanguage } from "@/lib/language";

export function Contact() {
  const { scrollTo } = useScroll();
  const { language, t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  const line1 = language === "fr" ? "Construisons" : "Let's build";
  const line2Normal = language === "fr" ? "l'avenir " : "something ";
  const line2Italic = language === "fr" ? "ensemble." : "together.";

  return (
    <footer id="contact" className="section-padding bg-[var(--paper)] border-t border-[rgba(13,13,13,0.08)] relative overflow-hidden">
      <div className="container-custom">
        {/* Top Tag & Interactive Letter Hopping Heading */}
        <div className="mb-14 rv">
          <div className="font-mono-tag mb-4">
            {t("09 — Contact", "09 — Contact")}
          </div>

          <h2 className="heading-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-[#0d0d0d] select-none">
            {/* Line 1 */}
            <span className="block">
              {line1.split("").map((char, i) => (
                <span
                  key={i}
                  className="inline-block transition-transform duration-200 hover:-translate-y-3 cursor-default"
                  style={{ display: char === " " ? "inline" : "inline-block" }}
                >
                  {char === " " ? "\u00A0" : char}
                </span>
              ))}
            </span>

            {/* Line 2 with Instrument Serif Italic Accent */}
            <span className="block mt-2">
              {line2Normal.split("").map((char, i) => (
                <span
                  key={i}
                  className="inline-block transition-transform duration-200 hover:-translate-y-3 cursor-default"
                >
                  {char === " " ? "\u00A0" : char}
                </span>
              ))}
              <span className="font-serif-italic text-[#77756f]">
                {line2Italic.split("").map((char, i) => (
                  <span
                    key={i}
                    className="inline-block transition-transform duration-200 hover:-translate-y-3 cursor-default"
                  >
                    {char}
                  </span>
                ))}
              </span>
            </span>
          </h2>
        </div>

        {/* Contact Details & Spinning Badge */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center py-12 border-y border-[rgba(13,13,13,0.08)]">
          {/* Email + Copy Chip */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-[#77756f] mb-3">
                {t("Direct Email", "Email direct")}
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#0d0d0d] underline decoration-[rgba(13,13,13,0.25)] underline-offset-8 hover:decoration-[#0d0d0d] transition-colors break-all"
                >
                  {PROFILE.email}
                </a>

                {/* Copy chip with aria-live */}
                <button
                  onClick={handleCopyEmail}
                  className="px-4 py-1.5 rounded-full text-xs font-mono border border-[rgba(13,13,13,0.15)] bg-[#ffffff] hover:bg-[#0d0d0d] hover:text-[#ffffff] transition-all shadow-sm"
                  aria-label={t("Copy email address", "Copier l'adresse email")}
                >
                  <span aria-live="polite">
                    {copied
                      ? t("Copied ✓", "Copié ✓")
                      : t("Copy", "Copier")}
                  </span>
                </button>
              </div>
            </div>

            {/* Phone & LinkedIn from Résumé */}
            <div className="flex flex-wrap gap-8 pt-4">
              <div>
                <div className="font-mono text-xs text-[#77756f] uppercase">
                  {t("Phone", "Téléphone")}
                </div>
                <a
                  href={PROFILE.phoneHref}
                  className="text-base font-semibold text-[#0d0d0d] hover:underline mt-0.5 block"
                >
                  {PROFILE.phone}
                </a>
              </div>

              <div>
                <div className="font-mono text-xs text-[#77756f] uppercase">
                  {t("Professional Profile", "Profil professionnel")}
                </div>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base font-semibold text-[#0d0d0d] hover:underline mt-0.5 block"
                >
                  LinkedIn ↗
                </a>
              </div>

              <div>
                <div className="font-mono text-xs text-[#77756f] uppercase">
                  {t("Location", "Localisation")}
                </div>
                <div className="text-base font-semibold text-[#0d0d0d] mt-0.5">
                  {language === "fr" ? PROFILE.locationFr : PROFILE.location}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Spinning Circular "Say Hello" Badge */}
          <div className="lg:col-span-4 flex items-center justify-center">
            <div className="relative w-36 h-36 flex items-center justify-center select-none">
              {/* Spinning SVG Circular Text Badge */}
              <svg
                viewBox="0 0 100 100"
                className="w-full h-full animate-[spin_18s_linear_infinite]"
                aria-hidden="true"
              >
                <path
                  id="textPathCircle"
                  d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                  fill="none"
                />
                <text className="font-mono text-[8.5px] uppercase tracking-[0.22em] fill-[#0d0d0d]">
                  <textPath href="#textPathCircle">
                    {language === "fr"
                      ? "CONTACTEZ-MOI · CLARA CASSAN · AÉROSPATIALE ·"
                      : "SAY HELLO · CLARA CASSAN · AEROSPACE ·"}
                  </textPath>
                </text>
              </svg>

              {/* Center Dot */}
              <div className="w-10 h-10 rounded-full bg-[#0d0d0d] text-[#ffffff] flex items-center justify-center font-mono text-xs font-bold shadow-md">
                CC
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer Line */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#77756f]">
          <div>
            © {new Date().getFullYear()} {PROFILE.name}.{" "}
            {t("All rights reserved.", "Tous droits réservés.")}
          </div>

          <div className="flex items-center gap-6">
            <button
              onClick={() => scrollTo("#hero")}
              className="hover:text-[#0d0d0d] transition-colors uppercase tracking-wider"
            >
              {t("Back to top ↑", "Haut de page ↑")}
            </button>
            <span>•</span>
            <span>Built with Next.js 15, React 19 &amp; Lenis</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
