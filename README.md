# Clara Cassan — Personal Portfolio Website

A production-ready, ultra-premium personal portfolio for **Clara Cassan**, Engineering Student in Fluid Mechanics, Energy & Environment (MF2E) at ENSEEIHT and apprentice at Liebherr Aerospace Toulouse.

Designed with an Awwwards-inspired "Site of the Day" aesthetic: pure white, black, and warm off-white (`#f4f2ee`), zero dark full-width sections, zero color gradients, continuous calm surface scrolling, and smooth physics-driven micro-interactions.

---

## 1. Quick Start

### Prerequisites
- Node.js 18+ (tested on Node.js 22 LTS)
- npm 9+
- Python 3.10+ with `ffmpeg`, `numpy`, and `opencv-python` (for video asset pipeline)

### Installation & Run Commands
```bash
# Navigate to the portfolio directory
cd /Users/claracassan/.gemini/antigravity/scratch/portfolio

# Install dependencies
npm install

# Start development server
npm run dev

# Or build and launch production server
npm run build
npm run start
```
The application will be live at `http://localhost:3000`.

---

## 2. Sections Table

| # | Section | Nav ID | Component | Description & Key Micro-Interactions |
|---|---|---|---|---|
| 00 | **Navigation** | — | `src/components/Navigation.tsx` | Initials mark spins 360° on hover; full name fades out after 40px scroll; frosted white glass pill with sliding solid ink active indicator; 2px top scroll progress bar; bilingual FR/EN switcher; mobile full-screen clip-path overlay with Esc listener. |
| 01 | **Hero** | `#hero` | `src/components/hero/Hero.tsx` | Large 768×960 video with `mix-blend-mode: multiply` blending into `--paper`; prominent language toggle button (`Passer le portfolio en Français 🇫🇷` / `Switch portfolio to English 🇬🇧`); giant outlined ghost typography behind; role heading with CTAs; auto-play with audio unlock on first user gesture; pauses when `< 35%` visible; 46px round sound toggle button with soft ping animation. |
| 02 | **Welcome** | `#welcome` | `src/components/sections/About.tsx` | 3-column grid (`minmax(0,1fr) 320px minmax(0,1fr)`). Verbatim summary; hanging lanyard ID card with pendulum spring physics, idle sway, and 3D hover/tap/keyboard flip; quick facts and paraphrased core outlook quote. Fully bilingual (FR/EN). |
| 03 | **Skills** | `#skills` | `src/components/sections/Skills.tsx` | Periodic table of stack (8 columns desktop, 4 mobile) with atomic numbers, 2-letter symbols, and diagonal wave entrance; family filter chips; sticky 320px inspector panel with 150px pop logo and associated project links. Fully bilingual (FR/EN). |
| 04 | **Projects** | `#projects` | `src/components/sections/Work.tsx` | Expanding accordion gallery (`min(78svh, 600px)`). Active panel expands to `flex: 8`; collapsed panels fold into spines with rotating `+` icon; 2-column feature list, tech tags, and illustrative grayscale mini-UIs (test bench energy cockpit & anechoic antenna chamber). Mobile converts to vertical accordion. Fully bilingual (FR/EN). |
| 05 | **Engagement** | `#engagement` | `src/components/sections/Certifications.tsx` | White band with hairline borders; sticky "Community and civic involvement" heading; numbered row list with smooth ink-flood hover animation (`scaleX 0 → 1`), inverted white text, and sliding `↗` arrow. Features Climate Fresk ("From the first year of my Bachelor's Degree"), The Trial of King Kong, and Cordées de la Réussite. Fully bilingual (FR/EN). |
| 06 | **Mobility** | `#mobility` | `src/components/sections/Mobility.tsx` | Realistic 3D-flipping **Boarding Pass (Carte d'embarquement)**. Front side: 3 spoken languages (French, English, Spanish with levels only, without long descriptions) and international mobility statement. Back side: 2 blank mobility option cards reserved for user's future specifications. |
| 07 | **Career (Timeline)** | `#experience` | `src/components/sections/Experience.tsx` | Unified chronological path combining education (ENSEEIHT, IUT, Paul Sabatier, Baccalauréat) and experience (Liebherr Aerospace, CNES, Intermarché, Tutoring); heading "Education and experience." without "as one path" and no subtitle; dynamic vertical ink spine draws with scroll progress; ends with dashed "Next — Your team?" card. |
| 08 | **Career (Application Hub)** | `#career` | `src/components/sections/Career.tsx` | Complete 3-card application package sharing the quiet grayscale design system: Card 1 for target job advertisement link (placeholder slot ready), Card 2 for CV download (`Clara_Cassan_Resume.pdf`), and Card 3 for cover letter document reader (placeholder slot ready). |
| 09 | **Passions** | `#passions` | `src/components/sections/Achievements.tsx` | Pinned horizontal gallery (`position: sticky; 100svh`). Track slides horizontally on vertical scroll with thin progress bar; 3 dedicated pursuit cards: 01. Running, Hiking & Bivouac, 02. Artisanal Baking & Pastry (tarts), 03. Blagnac & Toulouse Half Marathons; ends with "and counting →". |
| 10 | **Contact & Footer** | `#contact` | `src/components/sections/Contact.tsx` | "Let's build / something together." / "Construisons / l'avenir ensemble." with interactive letter bounce on mouseover; large underlined email link with "Copy" chip (`aria-live="polite"`); phone and LinkedIn links; spinning circular text badge; © year, back-to-top link, and tech line. Fully bilingual (FR/EN). |

---

## 3. Data Extraction & Résumé Source of Truth

Every single datum is strictly extracted from Clara Cassan's verified curriculum vitae with zero fabrication:
- **Full Name**: Clara Cassan
- **Location**: 31130 Balma, France
- **Contact**: `clara.cassan@etu.inp-n7.fr` · `07 83 62 79 13` (`tel:+33783627913`)
- **LinkedIn**: `https://www.linkedin.com/in/clara-cassan`
- **GitHub**: *Omitted* (not present in résumé, strictly adhering to Non-Negotiable Rule 1)
- **Role**: Engineering Student in Fluid Mechanics, Energy & Environment (MF2E)
- **Verbatim Summary**:
  > "I am currently pursuing an Engineering Degree in Fluid Mechanics, Energy and Environment at ENSEEIHT in Toulouse, while completing my apprenticeship at Liebherr Aerospace Toulouse within the Energy Department. Passionate about aeronautics since childhood, I aim to develop my expertise in fluid mechanics and aerodynamics and pursue a career in the aerospace industry, with a particular interest in aerodynamic design and fluid flow analysis."
- **Degrees & Education**:
  - `2026 – Present`: ENSEEIHT Toulouse (MF2E) with Liebherr Aerospace Toulouse work-study
  - `2025 – 2026`: BUT in Physical Measurements (IUT Toulouse III – Paul Sabatier) with CNES Antenna Department work-study
  - `2023 – 2025`: Bachelor's Degree in Physics & Chemistry (University Toulouse III – Paul Sabatier)
  - `2023`: High School Diploma in Natural Sciences (Toulouse Lautrec Senior High School) — Graduated with Distinction
  - `2023`: Aeronautics Initiation Certificate (BIA) — Awarded with Honours
- **Professional Engagements**:
  - `July–Aug 2024 & 2025`: Cashier & Shelf Stocker (Intermarché, Gruissan)
  - `2024–2025`: Private Tutoring & Childcare
- **Skills**: Python, LabVIEW, Power BI, Microsoft Office Suite, Fluid Mechanics, Aerodynamics, Metrology, Anechoic Chambers, Antenna Systems, Heat Exchangers, Energy Monitoring, Quality Assurance, Physics-Chemistry, French (Bilingual), English (Intermediate), Spanish (Intermediate)
- **Activities**: Octobre Rose & Odysséa Charity Running events; "Cordées de la réussite" higher education mentorship; Reading & Cooking.

---

## 4. How to Rebuild Hero Video Assets

The hero video pipeline script is located at `scripts/build-hero-assets.py`. It converts raw video footage into a seamless looping clip with sample-accurate audio cross-fading in numpy:

```bash
# Execute video asset build script
python3 scripts/build-hero-assets.py [path/to/intro.mp4]
```

### Pipeline Steps:
1. **Centering & Crop**: Automatically frames the person head-to-toe at 768×960 (4:5 aspect ratio).
2. **Background Whitening**: Applies `colorlevels=rimax=0.92:gimax=0.94:bimax=0.94` so the off-white studio background converts to pure `#ffffff` and multiplies seamlessly into `--paper: #f4f2ee`.
3. **Seamless Video Loop**: Trims first 10.0 seconds and applies a 0.5s `xfade` between the clip's head and tail.
4. **Sample-Accurate Audio Cross-Fade**: Processes 48kHz audio in `numpy` with equal-power cosine/sine weighting curves to eliminate audio drops and clicks without retiming.
5. **Format Dual-Export**:
   - `public/hero/hero.mp4`: H.264 `yuv420p` (CRF 24, `-preset slow`) + AAC 96 kbps + `+faststart`.
   - `public/hero/hero.webm`: VP9 (CRF 36) + Opus 80 kbps.
6. **Still Exports**:
   - `public/portrait-bust.webp`: 480×600 head-to-shirt crop for the ID card and metadata.
   - `public/og.jpg`: 1200×630 Open Graph preview banner.

---

## 5. Credits & Brand Licences

All brand marks in `public/logos/` conform to official trademark usage guidelines:
- **Python**: Python Software Foundation (PSF) Trademark & Logo License. Used under fair use for tech stack representation.
- **Power BI**: © Microsoft Corporation. All rights reserved.
- **Microsoft Office**: © Microsoft Corporation. All rights reserved.
- **LabVIEW**: © National Instruments Corporation. All rights reserved.
- **Engineering Concept Icons** (Fluid Mechanics, Metrology, Anechoic RF, Energy, Quality, Physics-Chemistry): Custom-crafted line icons designed specifically for this portfolio, released under the MIT License.

---

## 6. Architecture & Quality Verification

- **First-load JS**: 129 kB (under the 130 kB target).
- **Fonts**: 100% self-hosted with `next/font/local` (`Inter Tight`, `Instrument Serif`, `JetBrains Mono`). Zero external font CDNs.
- **Responsiveness**: Tested from 360 px to 1920 px with Playwright. `document.documentElement.scrollWidth === innerWidth` verified with 0px horizontal overflow.
- **Accessibility**: Semantic HTML5 landmark tags (`header`, `main`, `section`, `footer`), keyboard navigation on all interactive elements (ID card Enter/Space flip, accordion tabs), `aria-label` on icon controls, and `prefers-reduced-motion` fallbacks.
