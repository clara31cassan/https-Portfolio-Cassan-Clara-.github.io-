import React from "react";
import Image from "next/image";
import { assetPath } from "@/lib/assets";

export const BRAND_MAP: Record<string, { logo: string; glow: string; color: string }> = {
  Python: {
    logo: "/logos/python.svg",
    glow: "rgba(55, 118, 171, 0.25)",
    color: "#3776ab",
  },
  LabVIEW: {
    logo: "/logos/labview.svg",
    glow: "rgba(253, 184, 19, 0.25)",
    color: "#fdb813",
  },
  "Power BI": {
    logo: "/logos/powerbi.svg",
    glow: "rgba(242, 200, 17, 0.25)",
    color: "#f2c811",
  },
  "Microsoft Office": {
    logo: "/logos/msoffice.svg",
    glow: "rgba(235, 60, 0, 0.2)",
    color: "#ea3e23",
  },
  Excel: {
    logo: "/logos/msoffice.svg",
    glow: "rgba(16, 124, 65, 0.25)",
    color: "#107c41",
  },
};

export const CONCEPT_MAP: Record<string, { logo: string; glow: string }> = {
  "Reporting & KPI": { logo: "/logos/quality.svg", glow: "rgba(13, 13, 13, 0.08)" },
  Teamwork: { logo: "/logos/teamwork.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "Travail en équipe": { logo: "/logos/teamwork.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "Analytical Thinking": { logo: "/logos/analytical.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "Analytical thinking": { logo: "/logos/analytical.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "Esprit d'analyse": { logo: "/logos/analytical.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "Curiosity & Lifelong Learning": { logo: "/logos/curiosity.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "Curiosity and lifelong learning": { logo: "/logos/curiosity.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "Curiosité & apprentissage continu": { logo: "/logos/curiosity.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "Curiosité & Apprentissage continu": { logo: "/logos/curiosity.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "Resilience, Flexibility & Agility": { logo: "/logos/agility.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "Resilience, flexibility and agility": { logo: "/logos/agility.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "Résilience, flexibilité & agilité": { logo: "/logos/agility.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "Résilience, Flexibilité & Agilité": { logo: "/logos/agility.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "Performance hydrique": { logo: "/logos/fluid.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "Water Performance": { logo: "/logos/fluid.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "Suivi énergétique": { logo: "/logos/energy.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "Energy Tracking": { logo: "/logos/energy.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "Fluid Mechanics": { logo: "/logos/fluid.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "Mécanique des Fluides": { logo: "/logos/fluid.svg", glow: "rgba(13, 13, 13, 0.08)" },
  Aerodynamics: { logo: "/logos/fluid.svg", glow: "rgba(13, 13, 13, 0.08)" },
  Aérodynamique: { logo: "/logos/fluid.svg", glow: "rgba(13, 13, 13, 0.08)" },
  Metrology: { logo: "/logos/metrology.svg", glow: "rgba(13, 13, 13, 0.08)" },
  Métrologie: { logo: "/logos/metrology.svg", glow: "rgba(13, 13, 13, 0.08)" },
  Mesure: { logo: "/logos/metrology.svg", glow: "rgba(13, 13, 13, 0.08)" },
  Measurement: { logo: "/logos/metrology.svg", glow: "rgba(13, 13, 13, 0.08)" },
  Instrumentation: { logo: "/logos/metrology.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "Télécommunication": { logo: "/logos/antenna.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "Telecommunications": { logo: "/logos/antenna.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "Gestion de projet": { logo: "/logos/quality.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "Project Management": { logo: "/logos/quality.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "Anechoic Systems": { logo: "/logos/antenna.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "Anechoic Chambers": { logo: "/logos/antenna.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "Antenna Systems": { logo: "/logos/antenna.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "Chambres Anéchoïques": { logo: "/logos/antenna.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "Systèmes d'Antennes": { logo: "/logos/antenna.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "Heat Exchangers": { logo: "/logos/energy.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "Energy Monitoring": { logo: "/logos/energy.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "Quality Assurance": { logo: "/logos/quality.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "Démarche Qualité": { logo: "/logos/quality.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "Physics-Chemistry": { logo: "/logos/physics.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "Physique-Chimie": { logo: "/logos/physics.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "French (Bilingual)": { logo: "/logos/languages.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "English (Intermediate)": { logo: "/logos/languages.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "Spanish (Intermediate)": { logo: "/logos/languages.svg", glow: "rgba(13, 13, 13, 0.08)" },
  French: { logo: "/logos/languages.svg", glow: "rgba(13, 13, 13, 0.08)" },
  Français: { logo: "/logos/languages.svg", glow: "rgba(13, 13, 13, 0.08)" },
  English: { logo: "/logos/languages.svg", glow: "rgba(13, 13, 13, 0.08)" },
  Anglais: { logo: "/logos/languages.svg", glow: "rgba(13, 13, 13, 0.08)" },
  Spanish: { logo: "/logos/languages.svg", glow: "rgba(13, 13, 13, 0.08)" },
  Espagnol: { logo: "/logos/languages.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "Électrochimie": { logo: "/logos/physics.svg", glow: "rgba(13, 13, 13, 0.08)" },
  Electrochemistry: { logo: "/logos/physics.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "Mesures Physiques": { logo: "/logos/metrology.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "Physical Measurements": { logo: "/logos/metrology.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "Sécurité": { logo: "/logos/quality.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "Lab Safety": { logo: "/logos/quality.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "Oxydoréduction": { logo: "/logos/physics.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "Redox Reactions": { logo: "/logos/physics.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "Caractérisation": { logo: "/logos/metrology.svg", glow: "rgba(13, 13, 13, 0.08)" },
  Characterization: { logo: "/logos/metrology.svg", glow: "rgba(13, 13, 13, 0.08)" },
  Thermodynamique: { logo: "/logos/energy.svg", glow: "rgba(13, 13, 13, 0.08)" },
  Thermodynamics: { logo: "/logos/energy.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "Transferts thermiques": { logo: "/logos/energy.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "Heat Transfer": { logo: "/logos/energy.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "Échangeurs de chaleur": { logo: "/logos/energy.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "Flux énergétiques": { logo: "/logos/energy.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "Energy Fluxes": { logo: "/logos/energy.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "Efficacité énergétique": { logo: "/logos/energy.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "Energy Efficiency": { logo: "/logos/energy.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "Thermodynamique et transferts thermiques": { logo: "/logos/energy.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "Thermodynamics & Heat Transfer": { logo: "/logos/energy.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "Étude et dimensionnement d'un échangeur thermique": { logo: "/logos/energy.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "Heat Exchanger Study & Sizing": { logo: "/logos/energy.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "Analyse des flux énergétiques": { logo: "/logos/energy.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "Energy Flow Analysis": { logo: "/logos/energy.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "Récupération de chaleur fatale et efficacité énergétique": { logo: "/logos/energy.svg", glow: "rgba(13, 13, 13, 0.08)" },
  "Waste Heat Recovery & Energy Efficiency": { logo: "/logos/energy.svg", glow: "rgba(13, 13, 13, 0.08)" },
};

export function isBrand(name: string): boolean {
  return name in BRAND_MAP;
}

interface TechLogoProps {
  name: string;
  size?: number;
  className?: string;
  showGlow?: boolean;
}

export function TechLogo({ name, size = 32, className = "", showGlow = false }: TechLogoProps) {
  const brand = BRAND_MAP[name];
  const concept = CONCEPT_MAP[name];

  const logoSrc = brand ? brand.logo : concept ? concept.logo : "/logos/fluid.svg";
  const glow = brand ? brand.glow : concept ? concept.glow : "transparent";

  return (
    <div
      className={`relative inline-flex items-center justify-center transition-transform ${className}`}
      style={{
        width: size,
        height: size,
      }}
    >
      {showGlow && (
        <div
          className="absolute inset-0 rounded-full blur-xl pointer-events-none transition-opacity"
          style={{
            backgroundColor: glow,
            transform: "scale(1.4)",
          }}
        />
      )}
      <div className="relative z-10 w-full h-full flex items-center justify-center">
        <Image
          src={assetPath(logoSrc)}
          alt={`${name} icon`}
          width={size}
          height={size}
          className="object-contain w-full h-full"
          unoptimized
        />
      </div>
    </div>
  );
}
