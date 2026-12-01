"use client";

import React, { useState } from "react";
import { SKILLS, SKILL_GROUPS, SkillItem } from "@/lib/data";
import { TechLogo, isBrand } from "@/components/ui/TechLogo";
import { useLanguage } from "@/lib/language";

export function Skills() {
  const { language, t } = useLanguage();
  const [selectedFamily, setSelectedFamily] = useState<string>("All");
  const [activeSkill, setActiveSkill] = useState<SkillItem>(SKILLS[0]);

  return (
    <section id="skills" className="section-padding bg-[var(--paper)] border-t border-[rgba(13,13,13,0.06)] relative">
      <div className="container-custom">
        {/* Section Header */}
        <div className="mb-12 rv">
          <div className="font-mono-tag mb-3">
            {t("02 — Expertise", "02 — Compétences")}
          </div>
          <h2 className="heading-display text-4xl sm:text-5xl md:text-6xl text-[#0d0d0d]">
            {t("The periodic table of my ", "Le tableau périodique de mes ")}
            <span className="font-serif-italic text-[#77756f]">
              {t("skills.", "compétences.")}
            </span>
          </h2>
        </div>

        {/* Family Filter Chips */}
        <div className="flex flex-wrap gap-2 mb-10 rv">
          {SKILL_GROUPS.map((group) => {
            const isCurrent = selectedFamily === group.name;
            const displayName = language === "fr" ? group.nameFr : group.name;

            return (
              <button
                key={group.name}
                onClick={() => setSelectedFamily(group.name)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all duration-300 ${
                  isCurrent
                    ? "bg-[#0d0d0d] text-[#ffffff] shadow-sm scale-105"
                    : "bg-[#ffffff] text-[#77756f] border border-[rgba(13,13,13,0.1)] hover:border-[#0d0d0d] hover:text-[#0d0d0d]"
                }`}
              >
                {displayName}
                <span className="ml-1.5 opacity-60 text-[10px]">({group.count})</span>
              </button>
            );
          })}
        </div>

        {/* Main Layout: Grid + Inspector Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8 items-start">
          {/* Periodic Table Grid (5 cols desktop, 3 cols mobile for 25 items) */}
          <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-5 gap-2.5 sm:gap-3">
            {SKILLS.map((skill, index) => {
              const row = Math.floor(index / 5);
              const col = index % 5;
              const delay = (row + col) * 40;
              const matchesFilter = selectedFamily === "All" || skill.family === selectedFamily;
              const isSelected = activeSkill.name === skill.name;
              const displayName = language === "fr" && skill.nameFr ? skill.nameFr : skill.name;

              return (
                <button
                  key={skill.name}
                  onClick={() => setActiveSkill(skill)}
                  onMouseEnter={() => setActiveSkill(skill)}
                  onFocus={() => setActiveSkill(skill)}
                  className={`card-surface aspect-square p-2 sm:p-2.5 flex flex-col justify-between text-left transition-all duration-300 relative group overflow-hidden focus-visible:outline-2 ${
                    isSelected ? "ring-2 ring-[#0d0d0d] shadow-lg scale-105 z-10" : ""
                  } ${matchesFilter ? "opacity-100" : "opacity-20 scale-95 pointer-events-none"}`}
                  style={{
                    animationDelay: `${delay}ms`,
                  }}
                  aria-label={`${skill.name} (${skill.symbol}), atomic number ${skill.atomicNumber}`}
                >
                  {/* Top Bar: Atomic Number & Family Tag */}
                  <div className="flex justify-between items-center w-full font-mono text-[9px] text-[#77756f]">
                    <span>{skill.atomicNumber}</span>
                    <span className="text-[7px] uppercase tracking-wider hidden sm:inline">
                      {skill.symbol}
                    </span>
                  </div>

                  {/* Centred Large 2-Letter Symbol */}
                  <div className="my-auto text-center w-full">
                    <span className="font-bold text-xl sm:text-2xl tracking-tighter text-[#0d0d0d] group-hover:scale-110 transition-transform block">
                      {skill.symbol}
                    </span>
                  </div>

                  {/* Bottom: Skill Name */}
                  <div className="w-full">
                    <div className="text-[9.5px] sm:text-[10px] font-medium text-[#3a3a3a] line-clamp-2 leading-[1.15] text-center">
                      {displayName}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Inspector Panel: Sticky on the right */}
          <div className="lg:sticky lg:top-28 card-surface p-7 flex flex-col items-center text-center rv">
            <div className="w-full flex justify-between items-center text-xs font-mono uppercase tracking-widest text-[#77756f] border-b border-[rgba(13,13,13,0.08)] pb-3 mb-6">
              <span>{t("Inspector", "Inspecteur")}</span>
              <span>No. {activeSkill.atomicNumber}</span>
            </div>

            {/* Pop Animation Logo (150px) with subtle glow */}
            <div className="relative my-4 flex items-center justify-center h-[170px] w-full">
              <TechLogo
                name={activeSkill.name}
                size={140}
                showGlow={isBrand(activeSkill.name)}
                className="transition-all duration-500 transform hover:scale-110"
              />
            </div>

            {/* Skill Name & Symbol */}
            <h3 className="text-2xl font-bold tracking-tight text-[#0d0d0d] mt-2">
              {language === "fr" && activeSkill.nameFr ? activeSkill.nameFr : activeSkill.name}
            </h3>

            {/* Family Badge */}
            <div className="inline-block px-3 py-1 bg-[rgba(13,13,13,0.05)] text-[#3a3a3a] text-xs font-mono rounded-full mt-2">
              {language === "fr" ? activeSkill.familyFr : activeSkill.family}
            </div>

            {/* Associated Projects from Résumé */}
            <div className="mt-6 w-full text-left pt-5 border-t border-[rgba(13,13,13,0.08)]">
              <div className="text-[10px] font-mono uppercase tracking-widest text-[#77756f] mb-3">
                {t("Applied In Projects & Roles", "Appliqué dans les projets & missions")}
              </div>
              <ul className="space-y-1.5 text-xs text-[#3a3a3a]">
                {(language === "fr" && activeSkill.projectsFr
                  ? activeSkill.projectsFr
                  : activeSkill.projects
                ).map((proj, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0d0d0d]" />
                    <span>{proj}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
