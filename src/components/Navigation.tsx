"use client";

import React, { useState, useEffect, useRef } from "react";
import { NAV, PROFILE } from "@/lib/data";
import { useScroll } from "@/lib/scroll";
import { useLanguage } from "@/lib/language";

export function Navigation() {
  const { scrollTo } = useScroll();
  const { language, toggleLanguage } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("welcome");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Active pill indicator position
  const navContainerRef = useRef<HTMLDivElement>(null);
  const [indicatorStyle, setIndicatorStyle] = useState<{ left: number; width: number; opacity: number }>({
    left: 0,
    width: 0,
    opacity: 0,
  });

  // Track scroll position & progress
  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);

      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress(Math.min(Math.max(y / totalScroll, 0), 1));
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Track active section via IntersectionObserver with rootMargin: -45% 0px -50% 0px
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-45% 0px -50% 0px",
      }
    );

    NAV.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Update sliding indicator pill under active link
  useEffect(() => {
    if (!navContainerRef.current) return;
    const activeLinkEl = navContainerRef.current.querySelector(
      `[data-nav-id="${activeSection}"]`
    ) as HTMLElement | null;

    if (activeLinkEl) {
      setIndicatorStyle({
        left: activeLinkEl.offsetLeft,
        width: activeLinkEl.offsetWidth,
        opacity: 1,
      });
    } else {
      setIndicatorStyle((prev) => ({ ...prev, opacity: 0 }));
    }
  }, [activeSection, scrolled, language]);

  // Lock body scroll when mobile menu is open, handle Esc key
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") setMobileMenuOpen(false);
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => {
        document.body.style.overflow = "";
        window.removeEventListener("keydown", handleKeyDown);
      };
    } else {
      document.body.style.overflow = "";
    }
  }, [mobileMenuOpen]);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    scrollTo(`#${id}`);
  };

  return (
    <>
      {/* 2px ink scroll-progress bar along the very top */}
      <div
        className="fixed top-0 left-0 h-[2px] bg-[#0d0d0d] z-50 pointer-events-none transition-transform duration-75 ease-out origin-left"
        style={{ width: "100%", transform: `scaleX(${scrollProgress})` }}
        role="progressbar"
        aria-valuenow={Math.round(scrollProgress * 100)}
        aria-valuemin={0}
        aria-valuemax={100}
      />

      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled ? "py-3" : "py-6"
        }`}
      >
        <div className="container-custom flex items-center justify-between gap-4">
          {/* Left: Initials Mark + Full Name */}
          <button
            onClick={() => scrollTo("#hero")}
            className="group flex items-center gap-3.5 focus-visible:outline-2 shrink-0"
            aria-label="Back to hero"
          >
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-mono text-xs font-bold tracking-wider transition-all duration-500 group-hover:rotate-[360deg] ${
                scrolled
                  ? "bg-[#0d0d0d] text-[#ffffff] shadow-md border-transparent"
                  : "border border-[rgba(13,13,13,0.3)] text-[#0d0d0d] bg-transparent"
              }`}
              style={{ transition: "all 0.5s var(--ease), transform 0.6s var(--ease)" }}
            >
              {PROFILE.initials}
            </div>
            <span
              className={`font-semibold text-sm tracking-tight text-[#0d0d0d] transition-opacity duration-300 hidden sm:inline ${
                scrolled ? "opacity-0 pointer-events-none" : "opacity-100"
              }`}
            >
              {PROFILE.name}
            </span>
          </button>

          {/* Centre/Right: Desktop Pill Navigation */}
          <nav
            ref={navContainerRef}
            className={`hidden lg:flex items-center relative p-1.5 rounded-full transition-all duration-400 overflow-x-auto max-w-[calc(100vw-280px)] ${
              scrolled
                ? "bg-[rgba(255,255,255,0.85)] backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.06),inset_0_0_0_1px_rgba(13,13,13,0.08)]"
                : "bg-[rgba(244,242,238,0.7)] backdrop-blur-sm border border-[rgba(13,13,13,0.06)]"
            }`}
          >
            {/* Sliding solid ink indicator pill */}
            <div
              className="absolute top-1.5 bottom-1.5 bg-[#0d0d0d] rounded-full pointer-events-none transition-all duration-300"
              style={{
                left: `${indicatorStyle.left}px`,
                width: `${indicatorStyle.width}px`,
                opacity: indicatorStyle.opacity,
                transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            />

            {NAV.map((item) => {
              const isActive = activeSection === item.id;
              const displayLabel = language === "fr" ? item.labelFr : item.label;

              return (
                <button
                  key={item.id}
                  data-nav-id={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative z-10 px-3.5 py-1.5 rounded-full text-[12.5px] font-medium tracking-tight transition-colors duration-200 focus-visible:outline-none whitespace-nowrap ${
                    isActive ? "text-[#ffffff]" : "text-[#77756f] hover:text-[#0d0d0d]"
                  }`}
                >
                  {displayLabel}
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Language Switcher (FR / EN) & Mobile Menu Toggle */}
          <div className="flex items-center gap-2.5 shrink-0">
            {/* Language Switcher Pill */}
            <button
              onClick={toggleLanguage}
              className="px-3 py-1.5 rounded-full bg-[rgba(255,255,255,0.9)] backdrop-blur-md border border-[rgba(13,13,13,0.12)] text-xs font-mono font-bold tracking-wider text-[#0d0d0d] shadow-sm hover:bg-[#0d0d0d] hover:text-[#ffffff] transition-all flex items-center gap-1.5"
              aria-label={`Switch to ${language === "en" ? "French" : "English"}`}
            >
              <span className={language === "en" ? "opacity-100 font-extrabold" : "opacity-40"}>
                EN
              </span>
              <span className="opacity-30">|</span>
              <span className={language === "fr" ? "opacity-100 font-extrabold" : "opacity-40"}>
                FR
              </span>
            </button>

            {/* Mobile: "Menu" pill */}
            <div className="lg:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="px-4 py-1.5 rounded-full bg-[rgba(255,255,255,0.9)] backdrop-blur-md border border-[rgba(13,13,13,0.1)] text-xs font-mono font-medium tracking-wider uppercase text-[#0d0d0d] shadow-sm hover:bg-[#0d0d0d] hover:text-[#ffffff] transition-all"
                aria-expanded={mobileMenuOpen}
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? (language === "fr" ? "Fermer" : "Close") : "Menu"}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Paper Overlay (clip-path reveal) */}
      <div
        className={`fixed inset-0 z-50 bg-[#f4f2ee] flex flex-col justify-between p-8 lg:hidden transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-y-auto ${
          mobileMenuOpen
            ? "opacity-100 pointer-events-auto [clip-path:polygon(0_0,100%_0,100%_100%,0_100%)]"
            : "opacity-0 pointer-events-none [clip-path:polygon(100%_0,100%_0,100%_0,100%_0)]"
        }`}
      >
        <div className="flex items-center justify-between">
          <div className="font-mono text-xs text-[#77756f]">{PROFILE.name}</div>
          <div className="flex items-center gap-3">
            <button
              onClick={toggleLanguage}
              className="px-3 py-1 rounded-full border border-[rgba(13,13,13,0.15)] font-mono text-xs font-bold"
            >
              {language === "en" ? "Passer en Français 🇫🇷" : "Switch to English 🇬🇧"}
            </button>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="w-10 h-10 rounded-full border border-[rgba(13,13,13,0.15)] flex items-center justify-center font-mono text-xs uppercase text-[#0d0d0d] hover:bg-[#0d0d0d] hover:text-[#ffffff] transition-colors"
              aria-label="Close menu"
            >
              ESC
            </button>
          </div>
        </div>

        <nav className="flex flex-col gap-3.5 my-auto py-8">
          {NAV.map((item, index) => {
            const displayLabel = language === "fr" ? item.labelFr : item.label;

            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className="group flex items-baseline gap-4 text-left transition-transform duration-300 hover:translate-x-3"
                style={{
                  transitionDelay: `${mobileMenuOpen ? index * 30 : 0}ms`,
                }}
              >
                <span className="font-mono text-xs text-[#a9a6a0] tracking-widest">{item.number}</span>
                <span className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0d0d0d] group-hover:text-[#77756f] transition-colors">
                  {displayLabel}
                </span>
              </button>
            );
          })}
        </nav>

        <div className="pt-6 border-t border-[rgba(13,13,13,0.1)] flex justify-between items-center text-xs font-mono text-[#77756f]">
          <span>{PROFILE.location}</span>
          <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[#0d0d0d]">
            LinkedIn ↗
          </a>
        </div>
      </div>
    </>
  );
}
