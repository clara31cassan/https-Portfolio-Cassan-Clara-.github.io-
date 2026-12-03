"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { PROFILE } from "@/lib/data";
import { assetPath } from "@/lib/assets";
import { useLanguage } from "@/lib/language";

export function About() {
  const { language, t } = useLanguage();
  const [flipped, setFlipped] = useState(false);
  const [swingAngle, setSwingAngle] = useState(0);
  const cardContainerRef = useRef<HTMLDivElement>(null);
  const animationFrameRef = useRef<number | null>(null);

  // Physics state for pendulum swing
  const physicsRef = useRef({
    angle: 0,
    velocity: 0,
    targetAngle: 0,
    lastX: 0,
    lastTime: Date.now(),
  });

  // Pendulum swing animation loop with spring damping & idle sway
  useEffect(() => {
    let startTime = Date.now();

    const updatePhysics = () => {
      const p = physicsRef.current;
      const now = Date.now();
      const elapsed = (now - startTime) / 1000;

      // Subtle idle sway when no interaction
      const idleSway = Math.sin(elapsed * 1.8) * 1.2;

      // Spring physics toward targetAngle
      const spring = 0.08;
      const damping = 0.88;
      const force = (p.targetAngle - p.angle) * spring;
      p.velocity = (p.velocity + force) * damping;
      p.angle += p.velocity;

      // Slowly relax targetAngle back to 0
      p.targetAngle *= 0.94;

      setSwingAngle(p.angle + idleSway);
      animationFrameRef.current = requestAnimationFrame(updatePhysics);
    };

    animationFrameRef.current = requestAnimationFrame(updatePhysics);

    return () => {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent) => {
    const p = physicsRef.current;
    const now = Date.now();
    const dt = Math.max(now - p.lastTime, 16);
    const dx = e.clientX - p.lastX;

    // Convert pointer velocity to swing impulse
    const velocity = (dx / dt) * 12;
    p.targetAngle = Math.max(-18, Math.min(18, p.targetAngle + velocity));

    p.lastX = e.clientX;
    p.lastTime = now;
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setFlipped(!flipped);
    }
  };

  return (
    <section id="welcome" className="section-padding bg-[var(--paper)] relative overflow-hidden">
      <div className="container-custom">
        {/* Section Header */}
        <div className="mb-14 rv">
          <div className="font-mono-tag mb-3">
            {t("01 — Welcome", "01 — Bienvenue")}
          </div>
          <h2 className="heading-display text-4xl sm:text-5xl md:text-6xl text-[#0d0d0d]">
            {t("Aerospace & Mechanics ", "Apprentie Aéronautique & ")}
            <span className="font-serif-italic text-[#77756f]">
              {t("Apprentice.", "Mécanique.")}
            </span>
          </h2>
        </div>

        {/* Three-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px_minmax(0,1fr)] gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Story & Bio */}
          <div className="card-surface p-8 sm:p-10 flex flex-col justify-between rv" style={{ "--i": 1 } as React.CSSProperties}>
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-[#77756f] mb-4">
                {t("Profile & Focus", "Profil & Objectifs")}
              </div>
              <h3 className="text-2xl font-bold tracking-tight text-[#0d0d0d] mb-5">
                {t("Hi, I'm Clara.", "Bonjour, je suis Clara.")}
              </h3>
              <p className="text-sm md:text-[15px] leading-relaxed text-[#3a3a3a]">
                {language === "fr" ? PROFILE.resumeSummaryFr : PROFILE.resumeSummary}
              </p>
            </div>

            <div className="pt-6 border-t border-[rgba(13,13,13,0.08)] mt-8 flex flex-wrap gap-3">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-secondary text-xs"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>

          {/* Centre Column: Hanging Lanyard ID Card */}
          <div
            ref={cardContainerRef}
            onPointerMove={handlePointerMove}
            className="flex flex-col items-center justify-start py-4 relative rv"
            style={{ "--i": 2 } as React.CSSProperties}
          >
            {/* Hanging Lanyard Strap */}
            <div className="flex flex-col items-center z-10 select-none">
              <div className="w-[30px] h-[56px] bg-[#1a1a1a] rounded-sm relative overflow-hidden flex items-center justify-center shadow-inner">
                {/* Scrolling text on strap */}
                <div className="absolute inset-0 flex flex-col justify-around items-center opacity-40 font-mono text-[7px] text-[#ffffff] tracking-wider uppercase rotate-90 whitespace-nowrap">
                  <span>{PROFILE.initials} · MF2E</span>
                </div>
              </div>
              {/* Metal Clip */}
              <div className="w-5 h-4 bg-gradient-to-b from-[#d1d1d1] to-[#888888] rounded-t-sm shadow-sm -mt-0.5" />
              <div className="w-8 h-2 bg-gradient-to-r from-[#888888] via-[#e5e5e5] to-[#888888] rounded-full shadow-md -mt-0.5 z-20" />
            </div>

            {/* Pendulum Swinging & 3D Flipping Card Container */}
            <div
              className="relative cursor-pointer transition-transform duration-100 ease-out [perspective:1000px] mt-1"
              style={{
                transform: `rotate(${swingAngle}deg)`,
                transformOrigin: "top center",
              }}
              onMouseEnter={() => setFlipped(true)}
              onMouseLeave={() => setFlipped(false)}
              onClick={() => setFlipped(!flipped)}
              onKeyDown={handleKeyDown}
              tabIndex={0}
              role="button"
              aria-label={t(
                "Clara Cassan Engineer ID Card. Press Enter to flip.",
                "Carte d'ingénieur de Clara Cassan. Appuyez sur Entrée pour retourner."
              )}
            >
              <div
                className={`w-[300px] h-[410px] relative transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] [transform-style:preserve-3d] ${
                  flipped ? "[transform:rotateY(180deg)]" : ""
                }`}
              >
                {/* FRONT OF THE ID CARD */}
                <div className="absolute inset-0 w-full h-full rounded-[24px] bg-[#ffffff] border border-[rgba(13,13,13,0.12)] shadow-[0_20px_45px_-12px_rgba(0,0,0,0.12)] p-5 flex flex-col justify-between [backface-visibility:hidden]">
                  {/* Top Black Band */}
                  <div className="bg-[#0d0d0d] text-[#ffffff] -mx-5 -mt-5 px-5 py-3 rounded-t-[23px] flex items-center justify-between">
                    <span className="font-mono text-[10px] tracking-widest uppercase font-bold">
                      {t("ENGINEER ID", "CARTE D'INGÉNIEUR")}
                    </span>
                    <span className="font-mono text-[9px] text-[#a9a6a0]">
                      ENSEEIHT / MF2E
                    </span>
                  </div>

                  {/* Centred Portrait Photo with Gradient Ring */}
                  <div className="flex flex-col items-center mt-3">
                    <div className="relative group w-[128px] h-[156px] rounded-xl p-[2px] bg-gradient-to-b from-[#555555] via-[#a9a6a0] to-[#e5e5e5] shadow-md overflow-hidden">
                      <div className="relative w-full h-full rounded-[10px] overflow-hidden bg-[#f4f2ee]">
                        <Image
                          src={assetPath("/portrait-bust.webp")}
                          alt="Clara Cassan Portrait"
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                          sizes="128px"
                        />
                      </div>
                    </div>

                    <h4 className="mt-2.5 font-bold text-base tracking-tight text-[#0d0d0d]">
                      {PROFILE.name}
                    </h4>
                    <p className="text-[11px] font-mono text-[#77756f] text-center px-2 line-clamp-1">
                      {language === "fr" ? PROFILE.departmentFr : PROFILE.department}
                    </p>
                  </div>

                  {/* ID Details Rows */}
                  <div className="grid grid-cols-3 gap-2 py-2 border-y border-[rgba(13,13,13,0.08)] font-mono text-[9px]">
                    <div>
                      <div className="text-[#a9a6a0] uppercase">{t("ID No.", "N° ID")}</div>
                      <div className="font-semibold text-[#0d0d0d] mt-0.5">{PROFILE.idNumber}</div>
                    </div>
                    <div>
                      <div className="text-[#a9a6a0] uppercase">{t("Role", "Statut")}</div>
                      <div className="font-semibold text-[#0d0d0d] mt-0.5">
                        {t("Apprentice", "Apprentie")}
                      </div>
                    </div>
                    <div>
                      <div className="text-[#a9a6a0] uppercase">{t("Valid Till", "Validité")}</div>
                      <div className="font-semibold text-[#0d0d0d] mt-0.5">{PROFILE.graduationYear}</div>
                    </div>
                  </div>

                  {/* Bottom: Grayscale Barcode & Hologram */}
                  <div className="flex items-center justify-between pt-1">
                    {/* Stylized CSS Barcode */}
                    <div className="flex items-end gap-[1.5px] h-7 opacity-75">
                      {[3, 1, 2, 4, 1, 3, 2, 1, 4, 2, 1, 3, 2, 4, 1, 2, 3, 1, 2].map((w, idx) => (
                        <div
                          key={idx}
                          className="bg-[#0d0d0d] h-full"
                          style={{ width: `${w}px` }}
                        />
                      ))}
                    </div>

                    {/* Holographic Sticker */}
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#999999] via-[#e0e0e0] to-[#bbbbbb] border border-[rgba(255,255,255,0.8)] shadow-inner flex items-center justify-center font-mono text-[8px] font-bold text-[#333333]">
                      MF2E
                    </div>
                  </div>
                </div>

                {/* BACK OF THE ID CARD */}
                <div className="absolute inset-0 w-full h-full rounded-[24px] bg-[#ffffff] border border-[rgba(13,13,13,0.12)] shadow-[0_20px_45px_-12px_rgba(0,0,0,0.12)] p-6 flex flex-col justify-between [transform:rotateY(180deg)] [backface-visibility:hidden]">
                  <div>
                    <div className="text-[11px] font-mono tracking-widest uppercase font-bold text-[#0d0d0d] pb-2 border-b border-[rgba(13,13,13,0.08)] flex justify-between items-center">
                      <span>{t("WHAT I AM", "MON PROFIL")}</span>
                      <span className="text-[#77756f]">FRANCE</span>
                    </div>

                    <div className="mt-4 space-y-2.5 text-xs text-[#3a3a3a] leading-relaxed">
                      {language === "fr" ? (
                        <>
                          <p>• <strong>Diplôme :</strong> Ingénieur Mécanique des Fluides &amp; Énergie (ENSEEIHT).</p>
                          <p>• <strong>Industrie :</strong> Alternante chez Liebherr Aerospace Toulouse (Dép. Énergie).</p>
                          <p>• <strong>Formation :</strong> BUT Mesures Physiques &amp; alternance au CNES (Antennes).</p>
                          <p>• <strong>Distinctions :</strong> BIA avec mention &amp; Baccalauréat Scientifique avec mention.</p>
                        </>
                      ) : (
                        <>
                          <p>• <strong>Degree:</strong> Engineering in Fluid Mechanics, Energy &amp; Environment (ENSEEIHT).</p>
                          <p>• <strong>Industry:</strong> Work-study at Liebherr Aerospace Toulouse (Energy Dept).</p>
                          <p>• <strong>Background:</strong> Two-year Physical Measurements at IUT &amp; CNES Antenna Dept.</p>
                          <p>• <strong>Honours:</strong> Aeronautics Certificate (BIA) with Honours &amp; High School with Distinction.</p>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[rgba(13,13,13,0.08)]">
                    <div className="font-serif-italic text-sm text-[#0d0d0d]">
                      Clara Cassan
                    </div>
                    <div className="font-mono text-[9px] text-[#77756f] mt-1">
                      {t("If found, say hello · ", "Contact : ")}{PROFILE.email}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-[10px] font-mono uppercase tracking-widest text-[#a9a6a0] mt-3">
              {t("[ Tap or Hover to flip ID ]", "[ Cliquer ou survoler pour retourner ]")}
            </div>
          </div>

          {/* Right Column: Quick Facts */}
          <div className="card-surface p-8 sm:p-10 flex flex-col justify-start rv" style={{ "--i": 3 } as React.CSSProperties}>
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-[#77756f] mb-4">
                {t("Quick Facts", "Repères Clés")}
              </div>

              <div className="divide-y divide-[rgba(13,13,13,0.08)]">
                <div className="py-3">
                  <div className="text-[11px] font-mono text-[#a9a6a0] uppercase">{t("Location", "Localisation")}</div>
                  <div className="text-sm font-semibold text-[#0d0d0d] mt-0.5">{PROFILE.location}</div>
                </div>

                <div className="py-3">
                  <div className="text-[11px] font-mono text-[#a9a6a0] uppercase">{t("Current Education", "Formation Actuelle")}</div>
                  <div className="text-sm font-semibold text-[#0d0d0d] mt-0.5">ENSEEIHT, Toulouse (MF2E)</div>
                </div>

                <div className="py-3">
                  <div className="text-[11px] font-mono text-[#a9a6a0] uppercase">{t("Current Apprenticeship", "Alternance Actuelle")}</div>
                  <div className="text-sm font-semibold text-[#0d0d0d] mt-0.5">Liebherr Aerospace Toulouse</div>
                </div>

                <div className="py-3">
                  <div className="text-[11px] font-mono text-[#a9a6a0] uppercase">{t("Direct Email", "Email Direct")}</div>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-sm font-semibold text-[#0d0d0d] mt-0.5 hover:underline block break-all"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sub-section: My elevator pitch / Vidéo de présentation */}
        <div className="mt-10 lg:mt-12 card-surface p-6 sm:p-8 lg:p-10 rv" style={{ "--i": 4 } as React.CSSProperties}>
          <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0d0d0d] mb-6">
            {t("My elevator pitch", "Vidéo de présentation")}
          </h3>

          <div className="w-full max-w-4xl mx-auto rounded-2xl overflow-hidden bg-[#0d0d0d] border border-[rgba(13,13,13,0.1)] shadow-sm aspect-video">
            <video
              src={assetPath("/videos/elevator-pitch.mp4")}
              poster={assetPath("/images/elevator-pitch-poster.jpg")}
              controls
              playsInline
              preload="metadata"
              className="w-full h-full object-cover"
            >
              {t(
                "Your browser does not support the video tag.",
                "Votre navigateur ne supporte pas la lecture de vidéos."
              )}
            </video>
          </div>
        </div>
      </div>
    </section>
  );
}
