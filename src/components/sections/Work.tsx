"use client";

import React, { useState } from "react";
import { PROJECTS } from "@/lib/data";
import { assetPath } from "@/lib/assets";
import { TechLogo } from "@/components/ui/TechLogo";
import { useLanguage } from "@/lib/language";

export function Work() {
  const { language, t } = useLanguage();
  const [activeProjectId, setActiveProjectId] = useState<string>(PROJECTS[0].id);
  const [selectedImage, setSelectedImage] = useState<{ src: string; alt: string } | null>(null);

  return (
    <section id="projects" className="section-padding bg-[var(--paper)] border-t border-[rgba(13,13,13,0.06)] relative">
      <div className="container-custom">
        {/* Section Header */}
        <div className="mb-12 rv">
          <div className="font-mono-tag mb-3">
            {t("03 — Projects", "03 — Projets")}
          </div>
          <h2 className="heading-display text-4xl sm:text-5xl md:text-6xl text-[#0d0d0d]">
            {t("Academic & corporate ", "Projets universitaires ")}
            <span className="font-serif-italic text-[#77756f]">
              {t("projects.", "et entreprise.")}
            </span>
          </h2>
          <p className="mt-3 text-sm text-[#77756f] max-w-2xl">
            {t(
              "Key technical and engineering projects presented in chronological order, spanning laboratory research and aerospace apprenticeships.",
              "Projets clés d'ingénierie présentés par ordre chronologique, de la recherche expérimentale tutorée aux missions d'alternance aérospatiale."
            )}
          </p>
        </div>

        {/* Desktop Expanding Accordion Gallery (4 Chronological Projects Side-by-side) */}
        <div className="hidden lg:flex gap-4 min-h-[1020px] lg:h-[min(98svh,1060px)] xl:min-h-[1080px] w-full items-stretch">
          {PROJECTS.map((project) => {
            const isOpen = activeProjectId === project.id;
            const projectTitle = language === "fr" ? project.titleFr : project.title;
            const projectSubtitle = language === "fr" ? project.subtitleFr : project.subtitle;
            const projectKicker = language === "fr" ? project.kickerFr : project.kicker;
            const projectDesc = language === "fr" ? project.descriptionFr : project.description;
            const projectFeatures = language === "fr" ? project.featuresFr : project.features;
            const paragraphs = language === "fr" ? project.paragraphsFr : project.paragraphs;
            const projectCompany = language === "fr" && project.companyFr ? project.companyFr : project.company;
            const projectTech = language === "fr" && project.techFr ? project.techFr : project.tech;

            return (
              <div
                key={project.id}
                onClick={() => setActiveProjectId(project.id)}
                onFocus={() => setActiveProjectId(project.id)}
                tabIndex={0}
                className={`card-surface p-6 sm:p-7 relative transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden cursor-pointer focus-visible:outline-2 ${
                  isOpen ? "flex-[9] cursor-default" : "flex-[1] min-w-[58px] hover:flex-[1.2]"
                }`}
                style={{
                  transition: "flex 0.7s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s ease",
                }}
              >
                {!isOpen ? (
                  /* Collapsed Spine View */
                  <div className="h-full w-full flex flex-col justify-between items-center py-4 select-none">
                    <span className="font-mono text-sm font-bold text-[#0d0d0d]">
                      {project.index}
                    </span>

                    <div className="[writing-mode:vertical-rl] rotate-180 font-bold text-xs sm:text-sm tracking-tight text-[#3a3a3a] whitespace-nowrap overflow-hidden text-ellipsis max-h-[320px]">
                      {projectTitle}
                    </div>

                    <div className="w-8 h-8 rounded-full border border-[rgba(13,13,13,0.15)] flex items-center justify-center font-mono text-sm text-[#0d0d0d] group-hover:rotate-90 transition-transform duration-300">
                      +
                    </div>
                  </div>
                ) : (
                  /* Expanded Full Project View */
                  <div className="h-full w-full grid grid-cols-12 gap-5 xl:gap-6 items-stretch animate-fadeIn">
                    {/* Left Column: Details & Tech */}
                    <div className="col-span-6 flex flex-col justify-between h-full overflow-hidden">
                      {/* Scrollable Upper Content */}
                      <div className="flex-1 overflow-y-auto pr-2.5 space-y-2">
                        {/* Number & Kicker */}
                        <div className="flex items-center gap-2 font-mono text-xs text-[#77756f] mb-1 uppercase tracking-wider">
                          <span className="font-bold text-[#0d0d0d]">{project.index}</span>
                          <span>—</span>
                          <span className="truncate">{projectKicker}</span>
                        </div>

                        {/* Title */}
                        <h3 className="text-xl sm:text-[23px] font-bold tracking-tight text-[#0d0d0d] mb-1.5 leading-snug">
                          {projectTitle}
                        </h3>

                        {/* Subtitle / Lead if specified */}
                        {projectSubtitle && (
                          <div className="p-2.5 px-3 rounded-xl bg-[rgba(244,242,238,0.7)] border border-[rgba(13,13,13,0.06)] mb-2 text-xs sm:text-[12px] font-medium text-[#0d0d0d] leading-relaxed">
                            {projectSubtitle}
                          </div>
                        )}

                        {/* Paragraphs or Standard Description */}
                        {paragraphs && paragraphs.length > 0 ? (
                          <div className="space-y-1.5 text-xs sm:text-[11.5px] leading-relaxed text-[#3a3a3a] mb-2">
                            {paragraphs.map((p, idx) => (
                              <p key={idx}>{p}</p>
                            ))}
                          </div>
                        ) : null}

                        {/* Two-Column Feature List */}
                        {projectFeatures && projectFeatures.length > 0 && (
                          <div className="mb-2 space-y-1">
                            <div className="font-mono text-[9.5px] uppercase tracking-widest text-[#77756f] mb-1 flex items-center gap-1.5 font-semibold">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#0d0d0d]" />
                              <span>
                                {language === "fr"
                                  ? project.featuresLabelFr || "Phases & Livrables Clés"
                                  : project.featuresLabel || "Phases & Key Deliverables"}
                              </span>
                            </div>
                            <div className="space-y-1">
                              {projectFeatures.map((feature, i) => (
                                <div
                                  key={i}
                                  className="flex items-start gap-2 bg-[rgba(244,242,238,0.5)] py-1.5 px-2.5 rounded-lg border border-[rgba(13,13,13,0.04)] text-xs text-[#2a2a2a]"
                                >
                                  <span className="text-[#0d0d0d] font-bold shrink-0 mt-0.5">✓</span>
                                  <span className="leading-snug">{feature}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Scientific Publication Link Box */}
                        {project.article && (
                          <div className="mt-2.5 p-3 rounded-xl bg-[rgba(244,242,238,0.75)] border border-[rgba(13,13,13,0.08)] shadow-inner">
                            <div className="font-mono text-[9.5px] uppercase tracking-wider text-[#77756f] mb-1 flex items-center gap-1.5 font-semibold">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#0d0d0d]" />
                              <span>
                                {language === "fr"
                                  ? project.article.labelFr || "Publication scientifique de référence :"
                                  : project.article.label || "Reference scientific paper:"}
                              </span>
                            </div>
                            <a
                              href={project.article.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group inline-flex flex-wrap items-baseline gap-1.5 font-mono text-xs font-bold text-[#0d0d0d] hover:text-[#000] underline underline-offset-4 decoration-[rgba(13,13,13,0.35)] hover:decoration-[#0d0d0d] transition-all"
                            >
                              <span>{project.article.title}</span>
                              <span className="text-[11px] font-normal text-[#77756f]">
                                — {project.article.journal}
                              </span>
                              <span className="inline-block group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform text-xs">
                                ↗
                              </span>
                            </a>
                          </div>
                        )}

                        {/* Apprenticeship Report Link Box */}
                        {project.reportLink && (
                          <div className="mt-2.5 p-3 rounded-xl bg-[rgba(244,242,238,0.75)] border border-[rgba(13,13,13,0.08)] shadow-inner">
                            <div className="font-mono text-[9.5px] uppercase tracking-wider text-[#77756f] mb-1 flex items-center gap-1.5 font-semibold">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#0d0d0d]" />
                              <span>
                                {language === "fr"
                                  ? project.reportLink.labelFr || "Lien vers mon rapport d'alternance :"
                                  : project.reportLink.label || "Link to my apprenticeship report:"}
                              </span>
                            </div>
                            {project.reportLink.url ? (
                              <a
                                href={assetPath(project.reportLink.url)}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="group inline-flex flex-wrap items-baseline gap-1.5 font-mono text-xs font-bold text-[#0d0d0d] hover:text-[#000] underline underline-offset-4 decoration-[rgba(13,13,13,0.35)] hover:decoration-[#0d0d0d] transition-all"
                              >
                                <span>
                                  {language === "fr"
                                    ? project.reportLink.titleFr
                                    : project.reportLink.title}
                                </span>
                                <span className="text-[11px] font-normal text-[#77756f] no-underline">
                                  — PDF
                                </span>
                                <span className="inline-block group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform text-xs">
                                  ↗
                                </span>
                              </a>
                            ) : (
                              <div className="group inline-flex flex-wrap items-baseline gap-1.5 font-mono text-xs font-bold text-[#0d0d0d]">
                                <span>
                                  {language === "fr"
                                    ? project.reportLink.titleFr
                                    : project.reportLink.title}
                                </span>
                                <span className="text-[11px] font-normal text-[#77756f] italic">
                                  {language === "fr"
                                    ? "(Lien réservé / à venir)"
                                    : "(Link pending)"}
                                </span>
                                <span className="inline-block text-xs">
                                  ↗
                                </span>
                              </div>
                            )}
                          </div>
                        )}
                      </div>

                      {/* Tech Chips with shrink-0 to guarantee 100% full visibility */}
                      <div className="pt-3 pb-3 border-t border-[rgba(13,13,13,0.08)] shrink-0">
                        <div className="font-mono text-[10px] uppercase tracking-widest text-[#77756f] mb-1.5 flex items-center gap-1.5 font-semibold">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#0d0d0d]" />
                          <span>{t("Domain & Tools", "Domaine & Outils")}</span>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {projectTech.map((techItem) => (
                            <span
                              key={techItem}
                              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-[#ffffff] border border-[rgba(13,13,13,0.1)] text-[#0d0d0d] shadow-2xs"
                            >
                              <TechLogo name={techItem} size={14} />
                              <span>{techItem}</span>
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Right Column: Illustrative Graphical View */}
                    <div className="col-span-6 h-full flex flex-col justify-between bg-[#f8f8f7] rounded-2xl p-6 border border-[rgba(13,13,13,0.08)] shadow-inner relative overflow-hidden">
                      {/* Top Bar with Tag */}
                      <div className="flex items-center justify-between border-b border-[rgba(13,13,13,0.08)] pb-3">
                        <div className="flex items-center gap-2">
                          <div className="w-2.5 h-2.5 rounded-full bg-[#0d0d0d]" />
                          <div className="w-2.5 h-2.5 rounded-full bg-[#a9a6a0]" />
                          <div className="w-2.5 h-2.5 rounded-full bg-[#e5e5e5]" />
                          <span className="font-mono text-xs font-semibold text-[#0d0d0d] ml-2">
                            {projectCompany}
                          </span>
                        </div>
                        <span className="font-mono text-[10px] tracking-wider uppercase bg-[#ffffff] px-2.5 py-0.5 rounded-full border border-[rgba(13,13,13,0.1)] text-[#77756f]">
                          {project.uiType === "battery"
                            ? t("Schema & Prototyping", "Schéma & Prototypage")
                            : project.uiType === "anechoic"
                            ? t("Anechoic Minibase", "Minibase Anéchoïque")
                            : project.uiType === "heat-exchanger"
                            ? t("Waste Heat Recovery", "Récupération Chaleur Fatale")
                            : project.uiType === "reporting"
                            ? t("Energy & Water Reporting", "Reporting Énergie & Eau")
                            : project.uiType === "cockpit"
                            ? t("Test Bench Cockpit", "Cockpit Banc d'Essais")
                            : t("Upcoming Project", "Projet à venir")}
                        </span>
                      </div>

                      {/* Illustrative Graphical Component */}
                      <div className="my-auto py-2 flex-1 flex flex-col justify-between overflow-hidden">
                        {project.uiType === "battery" ? (
                          <BatteryUI
                            language={language}
                            paragraphs={
                              language === "fr"
                                ? project.rightParagraphsFr
                                : project.rightParagraphs
                            }
                            onImageClick={(src, alt) => setSelectedImage({ src, alt })}
                          />
                        ) : project.uiType === "anechoic" ? (
                          <AnechoicUI
                            language={language}
                            paragraphs={
                              language === "fr"
                                ? project.rightParagraphsFr
                                : project.rightParagraphs
                            }
                            onImageClick={(src, alt) => setSelectedImage({ src, alt })}
                          />
                        ) : project.uiType === "heat-exchanger" ? (
                          <HeatExchangerUI
                            language={language}
                            paragraphs={
                              language === "fr"
                                ? project.rightParagraphsFr
                                : project.rightParagraphs
                            }
                            onImageClick={(src, alt) => setSelectedImage({ src, alt })}
                          />
                        ) : project.uiType === "reporting" ? (
                          <ReportingUI
                            language={language}
                            paragraphs={
                              language === "fr"
                                ? project.rightParagraphsFr
                                : project.rightParagraphs
                            }
                            onImageClick={(src, alt) => setSelectedImage({ src, alt })}
                          />
                        ) : project.uiType === "cockpit" ? (
                          <CockpitUI />
                        ) : (
                          <PlaceholderUI language={language} />
                        )}
                      </div>

                      {/* Bottom Status Ticker */}
                      <div className="pt-3 border-t border-[rgba(13,13,13,0.08)] flex justify-between items-center font-mono text-[10px] text-[#77756f]">
                        <span>
                          {project.uiType === "battery"
                            ? t("PROTOTYPE: CELL 48", "PROTOTYPE : CELLULE 48")
                            : project.uiType === "anechoic"
                            ? t("TEST BENCH: OPERATIONAL", "BANC DE MESURE : OPÉRATIONNEL")
                            : project.uiType === "heat-exchanger"
                            ? t("ENERGY SAVINGS: ~50% REDUCTION", "GAINS ÉNERGÉTIQUES : ~50 % D'ÉCONOMIE")
                            : project.uiType === "reporting"
                            ? t("REPORTING: TOULOUSE & CAMPSAS", "SUIVI : TOULOUSE & CAMPSAS")
                            : project.uiType === "placeholder"
                            ? t("STATUS: PENDING", "STATUT : EN ATTENTE")
                            : t("TELEMETRY STREAM: ACTIVE", "FLUX TÉLÉMÉTRIQUE : ACTIF")}
                        </span>
                        <span>
                          {project.uiType === "battery"
                            ? t("CHARACTERIZATION COMPLETE", "CARACTÉRISATION TERMINÉE")
                            : project.uiType === "anechoic"
                            ? t("RF ALIGNMENT VALIDATED", "ALIGNEMENT RF VALIDÉ")
                            : project.uiType === "heat-exchanger"
                            ? t("WASTE HEAT RECOVERY", "VALORISATION CHALEUR FATALE")
                            : project.uiType === "reporting"
                            ? t("WATER REVIEW & POWER BI KPIs", "REVUE HYDRIQUE & KPI POWER BI")
                            : project.uiType === "placeholder"
                            ? t("CHRONOLOGICAL ORDER", "ORDRE CHRONOLOGIQUE")
                            : t("CONFIDENTIAL ARCHITECTURE", "ARCHITECTURE CONFIDENTIELLE")}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Mobile Vertical Accordion (4 Chronological Projects) */}
        <div className="lg:hidden flex flex-col gap-4">
          {PROJECTS.map((project) => {
            const isOpen = activeProjectId === project.id;
            const projectTitle = language === "fr" ? project.titleFr : project.title;
            const projectSubtitle = language === "fr" ? project.subtitleFr : project.subtitle;
            const projectFeatures = language === "fr" ? project.featuresFr : project.features;
            const paragraphs = language === "fr" ? project.paragraphsFr : project.paragraphs;
            const projectCompany = language === "fr" && project.companyFr ? project.companyFr : project.company;
            const projectTech = language === "fr" && project.techFr ? project.techFr : project.tech;

            return (
              <div
                key={project.id}
                className="card-surface p-6 overflow-hidden"
              >
                <button
                  onClick={() => setActiveProjectId(isOpen ? "" : project.id)}
                  className="w-full flex items-center justify-between text-left"
                >
                  <div>
                    <span className="font-mono text-xs text-[#77756f] uppercase">
                      {project.index} — {projectCompany}
                    </span>
                    <h3 className="text-xl font-bold text-[#0d0d0d] mt-1">
                      {projectTitle}
                    </h3>
                  </div>
                  <div
                    className={`w-8 h-8 rounded-full border border-[rgba(13,13,13,0.15)] flex items-center justify-center font-mono text-base transition-transform duration-300 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </div>
                </button>

                {isOpen && (
                  <div className="mt-6 pt-6 border-t border-[rgba(13,13,13,0.08)] flex flex-col gap-6">
                    {/* Subtitle / Lead if specified */}
                    {projectSubtitle && (
                      <div className="p-3 rounded-xl bg-[rgba(244,242,238,0.7)] border border-[rgba(13,13,13,0.06)] text-xs font-medium text-[#0d0d0d] leading-relaxed">
                        {projectSubtitle}
                      </div>
                    )}

                    {/* Paragraphs */}
                    {paragraphs && paragraphs.length > 0 && (
                      <div className="space-y-3 text-xs sm:text-sm leading-relaxed text-[#3a3a3a]">
                        {paragraphs.map((p, idx) => (
                          <p key={idx}>{p}</p>
                        ))}
                      </div>
                    )}

                    {/* Two-Column Feature List */}
                    {projectFeatures && projectFeatures.length > 0 && (
                      <div className="space-y-1.5">
                        <div className="font-mono text-[9.5px] uppercase tracking-widest text-[#77756f] mb-1 font-semibold">
                          {language === "fr"
                            ? project.featuresLabelFr || "Phases & Livrables Clés"
                            : project.featuresLabel || "Phases & Key Deliverables"}
                        </div>
                        {projectFeatures.map((feature, i) => (
                          <div key={i} className="text-xs text-[#3a3a3a] flex items-start gap-2 bg-[rgba(244,242,238,0.5)] p-2 rounded-lg">
                            <span className="font-bold text-[#0d0d0d]">✓</span>
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Scientific Publication Link Box */}
                    {project.article && (
                      <div className="p-4 rounded-xl bg-[rgba(244,242,238,0.75)] border border-[rgba(13,13,13,0.08)]">
                        <div className="font-mono text-[10px] uppercase tracking-wider text-[#77756f] mb-1.5 flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#0d0d0d]" />
                          <span>
                            {language === "fr"
                              ? project.article.labelFr || "Publication scientifique de référence :"
                              : project.article.label || "Reference scientific paper:"}
                          </span>
                        </div>
                        <a
                          href={project.article.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex flex-wrap items-baseline gap-1.5 font-mono text-xs font-bold text-[#0d0d0d] hover:text-[#000] underline underline-offset-4"
                        >
                          <span>{project.article.title}</span>
                          <span className="text-[11px] font-normal text-[#77756f]">
                            — {project.article.journal}
                          </span>
                          <span>↗</span>
                        </a>
                      </div>
                    )}

                    {/* Apprenticeship Report Link Box */}
                    {project.reportLink && (
                      <div className="p-4 rounded-xl bg-[rgba(244,242,238,0.75)] border border-[rgba(13,13,13,0.08)]">
                        <div className="font-mono text-[10px] uppercase tracking-wider text-[#77756f] mb-1.5 flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#0d0d0d]" />
                          <span>
                            {language === "fr"
                              ? project.reportLink.labelFr || "Lien vers mon rapport d'alternance :"
                              : project.reportLink.label || "Link to my apprenticeship report:"}
                          </span>
                        </div>
                        {project.reportLink.url ? (
                          <a
                            href={assetPath(project.reportLink.url)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex flex-wrap items-baseline gap-1.5 font-mono text-xs font-bold text-[#0d0d0d] hover:text-[#000] underline underline-offset-4"
                          >
                            <span>
                              {language === "fr"
                                ? project.reportLink.titleFr
                                : project.reportLink.title}
                            </span>
                            <span className="text-[11px] font-normal text-[#77756f] no-underline">
                              — PDF
                            </span>
                            <span>↗</span>
                          </a>
                        ) : (
                          <div className="inline-flex flex-wrap items-baseline gap-1.5 font-mono text-xs font-bold text-[#0d0d0d]">
                            <span>
                              {language === "fr"
                                ? project.reportLink.titleFr
                                : project.reportLink.title}
                            </span>
                            <span className="text-[11px] font-normal text-[#77756f] italic">
                              {language === "fr"
                                ? "(Lien réservé / à venir)"
                                : "(Link pending)"}
                            </span>
                            <span>↗</span>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Graphical Visual Box */}
                    <div className="bg-[#f8f8f7] rounded-xl p-4 border border-[rgba(13,13,13,0.08)]">
                      <div className="text-[10px] font-mono uppercase text-[#77756f] mb-3 flex justify-between">
                        <span>
                          {project.uiType === "battery"
                            ? t("Schema & Prototyping", "Schéma & Prototypage")
                            : project.uiType === "anechoic"
                            ? t("Anechoic Minibase", "Minibase Anéchoïque")
                            : project.uiType === "heat-exchanger"
                            ? t("Waste Heat Recovery", "Récupération Chaleur Fatale")
                            : project.uiType === "reporting"
                            ? t("Energy & Water Reporting", "Reporting Énergie & Eau")
                            : project.uiType === "placeholder"
                            ? t("Upcoming Project", "Projet à venir")
                            : t("Illustrative UI", "Interface Illustrée")}
                        </span>
                        <span>{projectCompany}</span>
                      </div>
                      {project.uiType === "battery" ? (
                        <BatteryUI
                          language={language}
                          paragraphs={
                            language === "fr"
                              ? project.rightParagraphsFr
                              : project.rightParagraphs
                          }
                          onImageClick={(src, alt) => setSelectedImage({ src, alt })}
                        />
                      ) : project.uiType === "anechoic" ? (
                        <AnechoicUI
                          language={language}
                          paragraphs={
                            language === "fr"
                              ? project.rightParagraphsFr
                              : project.rightParagraphs
                          }
                          onImageClick={(src, alt) => setSelectedImage({ src, alt })}
                        />
                      ) : project.uiType === "heat-exchanger" ? (
                        <HeatExchangerUI
                          language={language}
                          paragraphs={
                            language === "fr"
                              ? project.rightParagraphsFr
                              : project.rightParagraphs
                          }
                          onImageClick={(src, alt) => setSelectedImage({ src, alt })}
                        />
                      ) : project.uiType === "reporting" ? (
                        <ReportingUI
                          language={language}
                          paragraphs={
                            language === "fr"
                              ? project.rightParagraphsFr
                              : project.rightParagraphs
                          }
                          onImageClick={(src, alt) => setSelectedImage({ src, alt })}
                        />
                      ) : project.uiType === "cockpit" ? (
                        <CockpitUI />
                      ) : (
                        <PlaceholderUI language={language} />
                      )}
                    </div>

                    {/* Tech Chips */}
                    <div className="flex flex-wrap gap-2 pt-2">
                      {projectTech.map((techItem) => (
                        <span
                          key={techItem}
                          className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-[#ffffff] border border-[rgba(13,13,13,0.1)] text-[#0d0d0d]"
                        >
                          {techItem}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal for Full-Resolution Image Inspection */}
      {selectedImage && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-[#0d0d0d]/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 cursor-zoom-out animate-fadeIn"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#ffffff] rounded-2xl p-3 sm:p-5 shadow-2xl border border-[rgba(13,13,13,0.1)] flex flex-col items-center cursor-default"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full flex items-center justify-between pb-2.5 mb-2.5 border-b border-[rgba(13,13,13,0.08)] font-mono text-xs text-[#77756f]">
              <span className="truncate pr-4 text-[#0d0d0d] font-semibold text-xs sm:text-sm">
                {selectedImage.alt}
              </span>
              <button
                type="button"
                onClick={() => setSelectedImage(null)}
                className="px-3 py-1 rounded-full bg-[rgba(13,13,13,0.06)] hover:bg-[#0d0d0d] hover:text-[#ffffff] transition-colors font-mono text-xs font-semibold shrink-0"
              >
                ✕ {language === "fr" ? "Fermer" : "Close"}
              </button>
            </div>
            <div className="w-full max-h-[75vh] flex items-center justify-center overflow-hidden p-2 bg-[#f8f8f7] rounded-xl border border-[rgba(13,13,13,0.04)]">
              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="max-h-[72vh] w-auto max-w-full object-contain rounded-lg shadow-sm"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

/* Battery Project UI with Image from User & Right Paragraphs */
function BatteryUI({
  language,
  paragraphs,
  onImageClick,
}: {
  language: string;
  paragraphs?: string[];
  onImageClick?: (src: string, alt: string) => void;
}) {
  const imgSrc = assetPath("/images/battery-flexible-packaging.png");
  const imgAlt =
    language === "fr"
      ? "Schéma de principe et batterie flexible lithium-ion"
      : "Schematic and flexible packaging lithium-ion battery";

  return (
    <div className="space-y-2.5 select-none h-full flex flex-col justify-start overflow-hidden">
      {/* Schematic & Pouch Cell Photo Container */}
      <button
        type="button"
        onClick={() => onImageClick?.(imgSrc, imgAlt)}
        className="group rounded-xl overflow-hidden border border-[rgba(13,13,13,0.08)] bg-[#ffffff] p-1.5 flex items-center justify-center shadow-xs shrink-0 cursor-zoom-in hover:border-[#0d0d0d]/30 transition-all text-left"
      >
        <img
          src={imgSrc}
          alt={imgAlt}
          className="w-full h-auto max-h-[105px] sm:max-h-[115px] object-contain rounded-lg group-hover:scale-102 transition-transform duration-200"
        />
      </button>

      {/* Enlarged Description / Operating Principle Bubble requested by user */}
      <div className="p-3.5 sm:p-4 rounded-2xl bg-[#ffffff] border border-[rgba(13,13,13,0.08)] shadow-sm space-y-2 flex-1 flex flex-col justify-start overflow-y-auto">
        <div className="font-mono text-[9px] uppercase tracking-wider text-[#77756f] flex items-center gap-1.5 shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-[#0d0d0d]" />
          <span>
            {language === "fr"
              ? "Composition & Principe de fonctionnement :"
              : "Composition & Operating Principle:"}
          </span>
        </div>
        <div className="space-y-1.5 text-[11.5px] sm:text-[12px] leading-relaxed text-[#2a2a2a]">
          {paragraphs && paragraphs.length > 0 ? (
            paragraphs.map((p, idx) => (
              <p key={idx} className="leading-relaxed">
                {p}
              </p>
            ))
          ) : (
            <p className="leading-relaxed">
              {language === "fr"
                ? "Une batterie lithium-ion est constituée de deux électrodes..."
                : "A lithium-ion battery consists of two electrodes..."}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

/* Anechoic Chamber Project UI with Photo/3D from User & Procedure Bubble */
function AnechoicUI({
  language,
  paragraphs,
  onImageClick,
}: {
  language: string;
  paragraphs?: string[];
  onImageClick?: (src: string, alt: string) => void;
}) {
  const imgSrc = assetPath("/images/anechoic-chamber-minibase.png");
  const imgAlt =
    language === "fr"
      ? "Minibase de mesure anéchoïque CNES — Alignement optique & RF"
      : "CNES Anechoic Measurement Minibase — Optical & RF Alignment";

  return (
    <div className="space-y-2.5 select-none h-full flex flex-col justify-start overflow-hidden">
      {/* Photo / 3D Model of Anechoic Minibase */}
      <button
        type="button"
        onClick={() => onImageClick?.(imgSrc, imgAlt)}
        className="group rounded-xl overflow-hidden border border-[rgba(13,13,0.08)] bg-[#ffffff] p-1.5 flex items-center justify-center shadow-xs shrink-0 cursor-zoom-in hover:border-[#0d0d0d]/30 transition-all text-left"
      >
        <img
          src={imgSrc}
          alt={imgAlt}
          className="w-full h-auto max-h-[140px] sm:max-h-[155px] object-contain rounded-lg group-hover:scale-102 transition-transform duration-200"
        />
      </button>

      {/* Description / Alignment Procedure Bubble requested by user */}
      <div className="p-3.5 sm:p-4 rounded-2xl bg-[#ffffff] border border-[rgba(13,13,13,0.08)] shadow-sm space-y-2 flex-1 flex flex-col justify-start overflow-y-auto">
        <div className="font-mono text-[9px] uppercase tracking-wider text-[#77756f] flex items-center gap-1.5 shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-[#0d0d0d]" />
          <span>
            {language === "fr"
              ? "Procédure d'alignement & Caractérisation :"
              : "Alignment Procedure & Characterization:"}
          </span>
        </div>
        <div className="space-y-1.5 text-[11.5px] sm:text-[12px] leading-relaxed text-[#2a2a2a]">
          {paragraphs && paragraphs.length > 0 ? (
            paragraphs.map((p, idx) => (
              <p key={idx} className="leading-relaxed">
                {p}
              </p>
            ))
          ) : (
            <p className="leading-relaxed">
              {language === "fr"
                ? "Cette installation, récemment rénovée par le laboratoire..."
                : "This facility, recently refurbished by the laboratory..."}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

/* Heat Exchanger Project UI with 2 User CAD Photos & Thermal Study Bubble */
function HeatExchangerUI({
  language,
  paragraphs,
  onImageClick,
}: {
  language: string;
  paragraphs?: string[];
  onImageClick?: (src: string, alt: string) => void;
}) {
  const img1Src = assetPath("/images/heat-exchanger-cad.png");
  const img1Alt =
    language === "fr"
      ? "Modèle 3D de l'échangeur thermique (Liebherr-Aerospace Toulouse)"
      : "3D CAD Model of Heat Exchanger (Liebherr-Aerospace Toulouse)";

  const img2Src = assetPath("/images/heat-exchanger-bench.png");
  const img2Alt =
    language === "fr"
      ? "Schéma d'intégration de l'échangeur sur le banc d'essai d'air comprimé"
      : "Integration schematics of the heat exchanger on the compressed air test bench";

  return (
    <div className="space-y-2 select-none h-full flex flex-col justify-start overflow-hidden">
      {/* 2 Photos stacked cleanly at full column width: 3D CAD Exchanger + Test Bench Integration */}
      <div className="flex flex-col gap-2 shrink-0">
        <button
          type="button"
          onClick={() => onImageClick?.(img1Src, img1Alt)}
          className="group rounded-xl overflow-hidden border border-[rgba(13,13,13,0.08)] bg-[#ffffff] p-1.5 flex flex-col items-center justify-center shadow-xs hover:border-[#0d0d0d]/30 transition-all text-left cursor-zoom-in"
        >
          <div className="w-full flex items-center justify-center overflow-hidden rounded-lg bg-[#f8f8f7]">
            <img
              src={img1Src}
              alt={img1Alt}
              className="w-full h-auto max-h-[175px] sm:max-h-[190px] object-contain group-hover:scale-103 transition-transform duration-300"
            />
          </div>
          <span className="font-mono text-[9.5px] text-[#77756f] group-hover:text-[#0d0d0d] mt-1 text-center font-medium transition-colors">
            {language === "fr" ? "Modèle 3D de l'échangeur thermique" : "3D Heat Exchanger Model"} 🔍
          </span>
        </button>

        <button
          type="button"
          onClick={() => onImageClick?.(img2Src, img2Alt)}
          className="group rounded-xl overflow-hidden border border-[rgba(13,13,13,0.08)] bg-[#ffffff] p-1.5 flex flex-col items-center justify-center shadow-xs hover:border-[#0d0d0d]/30 transition-all text-left cursor-zoom-in"
        >
          <div className="w-full flex items-center justify-center overflow-hidden rounded-lg bg-[#f8f8f7]">
            <img
              src={img2Src}
              alt={img2Alt}
              className="w-full h-auto max-h-[200px] sm:max-h-[220px] object-contain group-hover:scale-103 transition-transform duration-300"
            />
          </div>
          <span className="font-mono text-[9.5px] text-[#77756f] group-hover:text-[#0d0d0d] mt-1 text-center font-medium transition-colors">
            {language === "fr" ? "Schéma d'intégration sur le banc d'essai" : "Test Bench Integration Schematics"} 🔍
          </span>
        </button>
      </div>

      {/* Description / Thermal Study Bubble */}
      <div className="p-3.5 sm:p-4 rounded-2xl bg-[#ffffff] border border-[rgba(13,13,13,0.08)] shadow-sm space-y-2 flex-1 flex flex-col justify-start overflow-y-auto">
        <div className="font-mono text-[9px] uppercase tracking-wider text-[#77756f] flex items-center gap-1.5 shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-[#0d0d0d]" />
          <span>
            {language === "fr"
              ? "Étude thermique & Valorisation énergétique :"
              : "Thermal Study & Energy Recovery:"}
          </span>
        </div>
        <div className="space-y-1.5 text-[11.5px] sm:text-[12px] leading-relaxed text-[#2a2a2a]">
          {paragraphs && paragraphs.length > 0 ? (
            paragraphs.map((p, idx) => (
              <p key={idx} className="leading-relaxed">
                {p}
              </p>
            ))
          ) : (
            <p className="leading-relaxed">
              {language === "fr"
                ? "Le projet consiste à étudier et dimensionner un échangeur thermique installé entre la sortie et l'entrée du banc d'essai..."
                : "The project consists of studying and sizing a heat exchanger installed between the outlet and inlet of the test bench..."}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

/* Energy & Water Reporting Project UI with Power BI Dashboard Photo & Objectives Bubble */
function ReportingUI({
  language,
  paragraphs,
  onImageClick,
}: {
  language: string;
  paragraphs?: string[];
  onImageClick?: (src: string, alt: string) => void;
}) {
  const imgSrc = assetPath("/images/energy-water-reporting-dashboard.png");
  const imgAlt =
    language === "fr"
      ? "Tableau de Bord Power BI — Consommation Air Comprimé & Réchauffeurs par Article (Liebherr)"
      : "Power BI Dashboard — Compressed Air & Reheaters Consumption per Part (Liebherr)";

  return (
    <div className="space-y-3 select-none h-full flex flex-col justify-start overflow-hidden">
      {/* Power BI Dashboard Photo at full column width */}
      <button
        type="button"
        onClick={() => onImageClick?.(imgSrc, imgAlt)}
        className="group rounded-xl overflow-hidden border border-[rgba(13,13,13,0.08)] bg-[#ffffff] p-2 flex flex-col items-center justify-center shadow-xs hover:border-[#0d0d0d]/30 transition-all text-left shrink-0 cursor-zoom-in"
      >
        <div className="w-full flex items-center justify-center overflow-hidden rounded-lg bg-[#ffffff]">
          <img
            src={imgSrc}
            alt={imgAlt}
            className="w-full h-auto max-h-[340px] object-contain group-hover:scale-102 transition-transform duration-300"
          />
        </div>
        <span className="font-mono text-[10px] text-[#77756f] group-hover:text-[#0d0d0d] mt-2 text-center font-medium transition-colors">
          {language === "fr"
            ? "Tableau de Bord Power BI — Consommation Air Comprimé & Réchauffeurs (cliquer pour agrandir)"
            : "Power BI Dashboard — Compressed Air & Reheaters Consumption (click to zoom)"} 🔍
        </span>
      </button>

      {/* Description / Results & Objectives Bubble */}
      <div className="p-4 sm:p-5 rounded-2xl bg-[#ffffff] border border-[rgba(13,13,13,0.08)] shadow-sm space-y-2.5 flex flex-col justify-start overflow-y-auto">
        <div className="font-mono text-[9px] uppercase tracking-wider text-[#77756f] flex items-center gap-1.5 shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-[#0d0d0d]" />
          <span>
            {language === "fr"
              ? "Résultats & Objectifs opérationnels :"
              : "Results & Operational Objectives:"}
          </span>
        </div>
        <div className="space-y-1.5 text-[11.5px] sm:text-[12px] leading-relaxed text-[#2a2a2a]">
          {paragraphs && paragraphs.length > 0 ? (
            paragraphs.map((p, idx) => (
              <p key={idx} className="leading-relaxed">
                {p}
              </p>
            ))
          ) : (
            <p className="leading-relaxed">
              {language === "fr"
                ? "Ce travail contribue à centraliser et rendre plus accessibles les données de consommation des différents sites..."
                : "This work contributes to centralizing and making consumption data across different sites more accessible..."}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

/* Grayscale Illustrative UI for Liebherr Test Bench Cockpit */
function CockpitUI() {
  return (
    <div className="space-y-4 select-none">
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-[#ffffff] p-3 rounded-lg border border-[rgba(13,13,13,0.06)] shadow-sm">
          <div className="font-mono text-[9px] text-[#77756f]">EXCHANGER FLUX</div>
          <div className="font-mono text-base font-bold text-[#0d0d0d] mt-1">428 kW</div>
          <div className="font-mono text-[9px] text-[#3a3a3a] mt-0.5">+14.2% recovery</div>
        </div>
        <div className="bg-[#ffffff] p-3 rounded-lg border border-[rgba(13,13,13,0.06)] shadow-sm">
          <div className="font-mono text-[9px] text-[#77756f]">BENCH POWER</div>
          <div className="font-mono text-base font-bold text-[#0d0d0d] mt-1">1.82 MW</div>
          <div className="font-mono text-[9px] text-[#3a3a3a] mt-0.5">Optimized load</div>
        </div>
        <div className="bg-[#ffffff] p-3 rounded-lg border border-[rgba(13,13,13,0.06)] shadow-sm">
          <div className="font-mono text-[9px] text-[#77756f]">EFFICIENCY</div>
          <div className="font-mono text-base font-bold text-[#0d0d0d] mt-1">94.6%</div>
          <div className="font-mono text-[9px] text-[#3a3a3a] mt-0.5">ISO 50001 norm</div>
        </div>
      </div>

      {/* Illustrative Bar Chart in Grayscale */}
      <div className="bg-[#ffffff] p-4 rounded-xl border border-[rgba(13,13,13,0.06)]">
        <div className="flex justify-between items-center text-[10px] font-mono text-[#77756f] mb-3">
          <span>TEST BENCH ENERGY DISTRIBUTION</span>
          <span>POWER BI TELEMETRY</span>
        </div>
        <div className="flex items-end gap-2 h-20 pt-2">
          {[40, 65, 30, 85, 95, 60, 75, 50, 90, 70].map((h, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-1">
              <div
                className="w-full rounded-t-sm transition-all duration-500"
                style={{
                  height: `${h}%`,
                  backgroundColor: i === 4 ? "#0d0d0d" : i % 2 === 0 ? "#77756f" : "#a9a6a0",
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* Grayscale UI for Placeholder Project 04 */
function PlaceholderUI({ language }: { language: string }) {
  return (
    <div className="h-full flex flex-col items-center justify-center text-center p-6 border-2 border-dashed border-[rgba(13,13,13,0.12)] rounded-xl bg-[rgba(244,242,238,0.5)] space-y-3 select-none">
      <span className="w-12 h-12 rounded-full bg-[#ffffff] border border-[rgba(13,13,13,0.1)] flex items-center justify-center text-sm font-mono font-bold text-[#0d0d0d] shadow-xs">
        04
      </span>
      <div>
        <h4 className="font-bold text-sm text-[#0d0d0d]">
          {language === "fr" ? "Projet 04 en attente" : "Project 04 Pending"}
        </h4>
        <p className="text-xs text-[#77756f] max-w-xs mt-1 leading-relaxed">
          {language === "fr"
            ? "Cet espace est prêt à recevoir la description et les visuels de votre quatrième projet lors de votre prochaine requête."
            : "This space is ready to receive the description and visuals of your fourth project in your next message."}
        </p>
      </div>
    </div>
  );
}
