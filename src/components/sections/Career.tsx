"use client";

import React, { useState } from "react";
import { CAREER_PACKAGE, PROFILE } from "@/lib/data";
import { assetPath } from "@/lib/assets";
import { useLanguage } from "@/lib/language";

export function Career() {
  const { language, t } = useLanguage();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="career" className="py-20 md:py-28 bg-[#ffffff] border-y border-[rgba(13,13,13,0.1)] relative">
      <div className="container-custom">
        {/* Section Header */}
        <div className="mb-14 rv">
          <div className="font-mono-tag mb-3">
            {t("07 — Career", "07 — Candidature")}
          </div>
          <h2 className="heading-display text-4xl sm:text-5xl md:text-6xl text-[#0d0d0d]">
            {t("Application & ", "Dossier & ")}
            <span className="font-serif-italic text-[#77756f]">
              {t("career.", "candidature.")}
            </span>
          </h2>
          <p className="mt-3 text-sm text-[#77756f] max-w-3xl">
            {t(
              "Centralized career package: targeted job advertisement, engineering curriculum vitae, personalized cover letter, and professional informational interviews.",
              "Dossier de candidature & perspectives : offre d'emploi ciblée, curriculum vitae d'ingénieure, lettre de motivation et entretiens métiers My Job Glasses."
            )}
          </p>
        </div>

        {/* 4-Card Application Hub Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch rv">
          {/* Card 1: Job Offer / Lien à une offre */}
          <div className="card-surface p-7 sm:p-8 flex flex-col justify-between border border-[rgba(13,13,13,0.08)] bg-[#ffffff]">
            <div>
              <div className="flex items-center justify-between font-mono text-[10px] text-[#77756f] uppercase tracking-wider mb-4 pb-3 border-b border-[rgba(13,13,13,0.06)]">
                <span>01 · {t("TARGET OPPORTUNITY", "OFFRE D'EMPLOI CIBLÉE")}</span>
                <span className="px-2 py-0.5 rounded-full bg-[#0d0d0d] text-[#ffffff] font-bold text-[9px]">
                  ARIANEGROUP · CDI
                </span>
              </div>

              <h3 className="text-2xl font-bold tracking-tight text-[#0d0d0d] mb-1">
                {language === "fr"
                  ? CAREER_PACKAGE.jobOffer.titleFr
                  : CAREER_PACKAGE.jobOffer.title}
              </h3>

              <div className="font-mono text-xs text-[#77756f] mb-6">
                {CAREER_PACKAGE.jobOffer.company} · {language === "fr" ? CAREER_PACKAGE.jobOffer.locationFr : CAREER_PACKAGE.jobOffer.location} · {CAREER_PACKAGE.jobOffer.reference}
              </div>

              {/* Document slot display */}
              <div className="p-6 rounded-2xl bg-[#f8f8f7] border border-[rgba(13,13,13,0.06)] mb-6 flex flex-col items-center justify-center text-center">
                <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center mb-3 text-lg">
                  📄
                </div>
                <div className="font-mono text-xs font-bold text-[#0d0d0d] mb-1">
                  CDI_Ingenieur_Composants_Turbomachines.pdf
                </div>
                <div className="font-mono text-[11px] text-[#77756f]">
                  {t("Official ArianeGroup job posting (PDF)", "Offre d'emploi officielle ArianeGroup (PDF)")}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[rgba(13,13,13,0.08)]">
              <a
                href={assetPath(CAREER_PACKAGE.jobOffer.downloadUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-primary text-xs w-full justify-center"
              >
                {t("View Full Job Posting (PDF) ↗", "Consulter l'offre complète (PDF) ↗")}
              </a>
            </div>
          </div>

          {/* Card 2: Curriculum Vitae (CV) */}
          <div className="card-surface p-7 sm:p-8 flex flex-col justify-between border border-[rgba(13,13,13,0.08)] bg-[#ffffff]">
            <div>
              <div className="flex items-center justify-between font-mono text-[10px] text-[#77756f] uppercase tracking-wider mb-4 pb-3 border-b border-[rgba(13,13,13,0.06)]">
                <span>02 · {t("CURRICULUM VITAE", "CURRICULUM VITAE")}</span>
                <span className="px-2 py-0.5 rounded-full bg-[#0d0d0d] text-[#ffffff] font-bold">
                  PDF
                </span>
              </div>

              <h3 className="text-2xl font-bold tracking-tight text-[#0d0d0d] mb-6">
                {language === "fr"
                  ? CAREER_PACKAGE.resume.titleFr
                  : CAREER_PACKAGE.resume.title}
              </h3>

              {/* CV Document Box */}
              <div className="rounded-2xl border border-[rgba(13,13,13,0.08)] bg-[rgba(244,242,238,0.5)] p-6 mb-6 text-center">
                <div className="w-10 h-10 rounded-full bg-[#ffffff] border border-[rgba(13,13,13,0.1)] mx-auto mb-2.5 flex items-center justify-center font-mono text-base text-[#77756f]">
                  📄
                </div>
                <div className="font-mono text-xs font-bold text-[#0d0d0d] mb-1">
                  {CAREER_PACKAGE.resume.fileName}
                </div>
                <p className="text-xs text-[#77756f] italic">
                  {t("Official engineering résumé (PDF)", "CV d'ingénieure officiel (PDF)")}
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-[rgba(13,13,13,0.08)]">
              <a
                href={assetPath(CAREER_PACKAGE.resume.downloadUrl)}
                download={CAREER_PACKAGE.resume.fileName}
                className="btn-pill-primary text-xs w-full justify-center"
              >
                {t("Download Résumé (PDF) ↓", "Télécharger le CV (PDF) ↓")}
              </a>
            </div>
          </div>

          {/* Card 3: Cover Letter / Lettre de motivation */}
          <div className="card-surface p-7 sm:p-8 flex flex-col justify-between border border-[rgba(13,13,13,0.08)] bg-[#ffffff]">
            <div>
              <div className="flex items-center justify-between font-mono text-[10px] text-[#77756f] uppercase tracking-wider mb-4 pb-3 border-b border-[rgba(13,13,13,0.06)]">
                <span>03 · {t("COVER LETTER", "LETTRE DE MOTIVATION")}</span>
                <span className="px-2 py-0.5 rounded-full bg-[#0d0d0d] text-[#ffffff] font-bold">
                  PDF
                </span>
              </div>

              <h3 className="text-2xl font-bold tracking-tight text-[#0d0d0d] mb-6">
                {language === "fr"
                  ? CAREER_PACKAGE.coverLetter.titleFr
                  : CAREER_PACKAGE.coverLetter.title}
              </h3>

              {/* Cover Letter Document Box */}
              <div className="rounded-2xl border border-[rgba(13,13,13,0.08)] bg-[rgba(244,242,238,0.5)] p-6 mb-6 text-center">
                <div className="w-10 h-10 rounded-full bg-[#ffffff] border border-[rgba(13,13,13,0.1)] mx-auto mb-2.5 flex items-center justify-center font-mono text-base text-[#77756f]">
                  ✉
                </div>
                <div className="font-mono text-xs font-bold text-[#0d0d0d] mb-1">
                  {CAREER_PACKAGE.coverLetter.fileName}
                </div>
                <p className="text-xs text-[#77756f] italic">
                  {t(
                    "ArianeGroup · Turbomachinery Components Engineer (PDF)",
                    "ArianeGroup · Ingénieur Composants Turbomachines (PDF)"
                  )}
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-[rgba(13,13,13,0.08)]">
              <a
                href={assetPath(CAREER_PACKAGE.coverLetter.downloadUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-primary text-xs w-full justify-center"
              >
                {t("View Cover Letter (PDF) ↗", "Consulter la lettre (PDF) ↗")}
              </a>
            </div>
          </div>

          {/* Card 4: Mes entretiens My Job Glasses */}
          <div className="lg:col-span-3 card-surface p-7 sm:p-9 border border-[rgba(13,13,13,0.08)] bg-[#ffffff]">
            <div className="flex items-center justify-between font-mono text-[10px] text-[#77756f] uppercase tracking-wider mb-4 pb-3 border-b border-[rgba(13,13,13,0.06)]">
              <span>04 · {t("ENGINEERING INTERVIEWS", "ENTRETIENS PROFESSIONNELS")}</span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#0d0d0d] text-[#ffffff] font-bold text-[10px]">
                MY JOB GLASSES
              </span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0d0d0d] mb-3">
              {language === "fr"
                ? CAREER_PACKAGE.myJobGlasses.titleFr
                : CAREER_PACKAGE.myJobGlasses.title}
            </h3>

            {/* Introductory sentence specified by user */}
            <p className="text-sm sm:text-[15px] text-[#3a3a3a] leading-relaxed mb-8 max-w-4xl">
              {language === "fr"
                ? CAREER_PACKAGE.myJobGlasses.introFr
                : CAREER_PACKAGE.myJobGlasses.intro}
            </p>

            {/* 2 Sub-parts Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-[rgba(13,13,13,0.08)]">
              {CAREER_PACKAGE.myJobGlasses.interviews.map((interview, idx) => (
                <div
                  key={interview.id}
                  className="p-6 sm:p-7 rounded-2xl bg-[#faf9f7] border border-[rgba(13,13,13,0.08)] flex flex-col justify-between"
                >
                  <div>
                    {/* Sub-part Tag & Index */}
                    <div className="flex items-center justify-between font-mono text-[10px] text-[#77756f] uppercase tracking-wider mb-3">
                      <span>04.{idx + 1} · {interview.company}</span>
                      <span className="px-2 py-0.5 rounded-full bg-[#ffffff] border border-[rgba(13,13,13,0.1)] text-[#0d0d0d] font-bold text-[9px]">
                        {language === "fr" ? interview.tagFr : interview.tag}
                      </span>
                    </div>

                    {/* Sub-part Title */}
                    <h4 className="text-base sm:text-lg font-bold text-[#0d0d0d] leading-snug mb-4">
                      {language === "fr" ? interview.titleFr : interview.title}
                    </h4>

                    {interview.hasContent ? (
                      /* Document Available Card Reader */
                      <div className="rounded-xl border border-[rgba(13,13,13,0.1)] bg-[#ffffff] p-5 mb-6 text-left shadow-xs transition-all">
                        <div className="flex items-center justify-between pb-3 mb-3 border-b border-[rgba(13,13,13,0.06)] font-mono text-[9px] uppercase tracking-wider text-[#77756f]">
                          <span className="flex items-center gap-1.5 font-bold text-[#0d0d0d]">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#107c41]" />
                            {t("Debrief Available", "Compte-rendu disponible")}
                          </span>
                          <span>
                            {language === "fr"
                              ? interview.exchangeTypeFr || "Entretien"
                              : interview.exchangeType || "Interview"}
                          </span>
                        </div>

                        <div className="text-xs text-[#2b2b2b] leading-relaxed space-y-2.5">
                          <p>{language === "fr" ? interview.paragraphsFr?.[0] : interview.paragraphs?.[0]}</p>

                          {expandedId === interview.id && (
                            <div className="space-y-2.5 pt-2 border-t border-[rgba(13,13,13,0.06)] animate-fadeIn">
                              {(language === "fr" ? interview.paragraphsFr : interview.paragraphs)?.slice(1).map((p, pIdx) => (
                                <p key={pIdx}>{p}</p>
                              ))}
                            </div>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleExpand(interview.id)}
                          className="mt-3 text-[11px] font-mono font-bold text-[#0d0d0d] hover:underline flex items-center gap-1 cursor-pointer"
                        >
                          {expandedId === interview.id
                            ? t("Show excerpt ↑", "Réduire la lecture ↑")
                            : language === "fr"
                              ? `Lire l'intégralité du compte-rendu (${interview.paragraphsFr?.length || 4} paragraphes) ↓`
                              : `Read full debrief inline (${interview.paragraphs?.length || 4} paragraphs) ↓`}
                        </button>
                      </div>
                    ) : (
                      /* Dedicated Interview Report Placeholder Box */
                      <div className="border-2 border-dashed border-[rgba(13,13,13,0.18)] rounded-xl p-5 bg-[#ffffff] mb-6 text-center">
                        <div className="w-10 h-10 rounded-full bg-[#f4f2ee] border border-[rgba(13,13,13,0.1)] mx-auto mb-2.5 flex items-center justify-center font-mono text-base text-[#77756f]">
                          📄
                        </div>
                        <div className="font-mono text-xs font-bold text-[#0d0d0d] mb-1">
                          {t("Interview Debrief Slot", "Espace Compte-Rendu d'Entretien")}
                        </div>
                        <p className="text-xs text-[#77756f] leading-relaxed italic">
                          {language === "fr" ? interview.placeholderFr : interview.placeholder}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Action Button: LinkedIn Profile */}
                  {interview.linkedinUrl && (
                    <div className="pt-3 border-t border-[rgba(13,13,13,0.06)]">
                      <a
                        href={interview.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-pill-secondary text-xs w-full justify-center flex items-center gap-1.5 hover:border-[#0077b5] hover:text-[#0077b5]"
                        title={t("View LinkedIn profile", "Consulter le profil LinkedIn")}
                      >
                        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                        </svg>
                        <span>{t("LinkedIn Profile ↗", "Profil LinkedIn ↗")}</span>
                      </a>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
