"use client";

import React from "react";
import { LanguageProvider } from "@/lib/language";
import { SmoothScrollProvider } from "@/lib/scroll";
import { useRevealObserver } from "@/lib/hooks";
import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/hero/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Work } from "@/components/sections/Work";
import { Certifications } from "@/components/sections/Certifications";
import { Mobility } from "@/components/sections/Mobility";
import { Experience } from "@/components/sections/Experience";
import { Career } from "@/components/sections/Career";
import { Achievements } from "@/components/sections/Achievements";
import { Contact } from "@/components/sections/Contact";

function AppContent() {
  // Global RevealObserver for .rv and .rv-mask elements
  useRevealObserver();

  return (
    <SmoothScrollProvider>
      <div className="relative min-h-screen bg-[var(--paper)] text-[var(--ink)] selection:bg-[#0d0d0d] selection:text-[#f4f2ee]">
        {/* Navigation Bar */}
        <Navigation />

        {/* Continuous Calm Scroll Surface */}
        <main className="w-full relative">
          {/* 1. Hero */}
          <Hero />

          {/* 2. Welcome: Hanging Lanyard ID Card */}
          <About />

          {/* 3. Skills: Periodic Table of My Stack */}
          <Skills />

          {/* 4. Projects: Expanding Accordion Gallery */}
          <Work />

          {/* 5. Engagement: Community & Civic Involvement */}
          <Certifications />

          {/* 6. Mobility: Boarding Pass & International Aspirations */}
          <Mobility />

          {/* 7. Career: Education & Experience Timeline */}
          <Experience />

          {/* 8. Career Hub: Job Offer slot, CV download, Cover Letter slot */}
          <Career />

          {/* 9. Passions: Sport, Wilderness & Personal Pursuits */}
          <Achievements />

          {/* 10. Contact + Footer */}
          <Contact />
        </main>
      </div>
    </SmoothScrollProvider>
  );
}

export function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
