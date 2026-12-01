export interface Profile {
  name: string;
  firstName: string;
  lastName: string;
  initials: string;
  role: string;
  roleFr: string;
  roleShort: string;
  roleShortFr: string;
  email: string;
  phone: string;
  phoneHref: string;
  location: string;
  locationFr: string;
  resumeSummary: string;
  resumeSummaryFr: string;
  additionalSummary: string;
  additionalSummaryFr: string;
  github?: string;
  linkedin: string;
  resumePath: string;
  graduationYear: string;
  department: string;
  departmentFr: string;
  idNumber: string;
  quote: string;
  quoteFr: string;
}

export interface NavItem {
  id: string;
  label: string;
  labelFr: string;
  number: string;
}

export interface SkillItem {
  atomicNumber: number;
  symbol: string;
  name: string;
  nameFr?: string;
  family: string;
  familyFr: string;
  logo: string;
  isBrand: boolean;
  projects: string[];
  projectsFr?: string[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  titleFr: string;
  subtitle?: string;
  subtitleFr?: string;
  kicker: string;
  kickerFr: string;
  company: string;
  companyFr?: string;
  description: string;
  descriptionFr: string;
  features: string[];
  featuresFr: string[];
  featuresLabel?: string;
  featuresLabelFr?: string;
  tech: string[];
  techFr?: string[];
  github?: string;
  uiType: "cockpit" | "anechoic" | "battery" | "placeholder" | "heat-exchanger" | "reporting";
  paragraphs?: string[];
  paragraphsFr?: string[];
  article?: {
    title: string;
    journal: string;
    url: string;
    label?: string;
    labelFr?: string;
  };
  reportLink?: {
    title: string;
    titleFr: string;
    label?: string;
    labelFr?: string;
    url?: string;
  };
  rightDescription?: string;
  rightDescriptionFr?: string;
  rightParagraphs?: string[];
  rightParagraphsFr?: string[];
  image?: string;
  images?: string[];
}

export interface EngagementItem {
  number: string;
  title: string;
  titleFr: string;
  issuer: string;
  issuerFr: string;
  year: string;
  yearFr: string;
  tag: string;
  tagFr: string;
  detail: string;
  detailFr: string;
  points?: { label: string; text: string }[];
  pointsFr?: { label: string; text: string }[];
}

export type CertificationItem = EngagementItem;

export interface LanguageItem {
  code: string;
  language: string;
  languageFr: string;
  level: string;
  levelFr: string;
  badge: string;
  badgeFr: string;
}

export interface MobilityOption {
  id: string;
  number: string;
  title: string;
  titleFr: string;
  subtitle: string;
  subtitleFr: string;
  destinations?: string[];
  destinationsFr?: string[];
  paragraphs: string[];
  paragraphsFr: string[];
  isPending?: boolean;
}

export interface MobilityData {
  languages: LanguageItem[];
  internationalAspirations: {
    title: string;
    titleFr: string;
    statement: string;
    statementFr: string;
    optionsHint: string;
    optionsHintFr: string;
    options: MobilityOption[];
  };
}

export interface TimelineItem {
  year: string;
  title: string;
  titleFr: string;
  place: string;
  placeFr: string;
  type: "education" | "experience" | "certification";
  typeFr: string;
  detail: string;
  detailFr: string;
}

export interface CareerPackageData {
  jobOffer: {
    title: string;
    titleFr: string;
    company: string;
    companyFr: string;
    location: string;
    locationFr: string;
    reference: string;
    contract: string;
    contractFr: string;
    description: string;
    descriptionFr: string;
    programs: string;
    programsFr: string;
    profileMatch: string;
    profileMatchFr: string;
    downloadUrl: string;
    fileName: string;
    keyMissions?: string[];
    keyMissionsFr?: string[];
    placeholder?: string;
    placeholderFr?: string;
    url?: string;
  };
  resume: {
    title: string;
    titleFr: string;
    description: string;
    descriptionFr: string;
    downloadUrl: string;
    fileName: string;
  };
  coverLetter: {
    title: string;
    titleFr: string;
    description: string;
    descriptionFr: string;
    downloadUrl: string;
    fileName: string;
    placeholder?: string;
    placeholderFr?: string;
  };
  myJobGlasses: {
    title: string;
    titleFr: string;
    tag: string;
    tagFr: string;
    intro: string;
    introFr: string;
    interviews: {
      id: string;
      title: string;
      titleFr: string;
      interviewee: string;
      role: string;
      roleFr: string;
      company: string;
      companyFr: string;
      tag: string;
      tagFr: string;
      placeholder?: string;
      placeholderFr?: string;
      fileUrl?: string;
      fileName?: string;
      linkedinUrl?: string;
      contentTitle?: string;
      contentTitleFr?: string;
      exchangeType?: string;
      exchangeTypeFr?: string;
      paragraphs?: string[];
      paragraphsFr?: string[];
      hasContent?: boolean;
    }[];
  };
}

export interface AchievementItem {
  index: string;
  platform: string;
  label: string;
  labelFr: string;
  caption: string;
  captionFr: string;
  detail: string;
  detailFr: string;
  statNumber: number;
  statPrefix?: string;
  statSuffix?: string;
  statSuffixFr?: string;
  statText?: string;
  statTextFr?: string;
  glowColor: string;
}

export const PROFILE: Profile = {
  name: "Clara Cassan",
  firstName: "CLARA",
  lastName: "CASSAN",
  initials: "CC",
  role: "Engineering Student in Fluid Mechanics, Energy & Environment",
  roleFr: "Élève-ingénieure en Mécanique des Fluides, Énergie & Environnement",
  roleShort: "Fluid Mechanics & Energy Engineer",
  roleShortFr: "Ingénieure Mécanique des Fluides & Énergie",
  email: "clara.cassan@etu.inp-n7.fr",
  phone: "07 83 62 79 13",
  phoneHref: "tel:+33783627913",
  location: "31130 Balma, France",
  locationFr: "31130 Balma, France",
  resumeSummary:
    "I am currently pursuing an Engineering Degree in Fluid Mechanics, Energy and Environment at ENSEEIHT in Toulouse, while completing my apprenticeship at Liebherr Aerospace Toulouse within the Energy Department. Passionate about aeronautics since childhood, I aim to develop my expertise in fluid mechanics and aerodynamics and pursue a career in the aerospace industry, with a particular interest in turbomachinery.",
  resumeSummaryFr:
    "Je poursuis actuellement un diplôme d'ingénieur en Mécanique des Fluides, Énergie et Environnement à l'ENSEEIHT à Toulouse, tout en réalisant mon apprentissage chez Liebherr Aerospace Toulouse au sein du Département Énergie. Passionnée d'aéronautique depuis l'enfance, je souhaite développer mon expertise en mécanique des fluides et aérodynamique et mener une carrière dans l'industrie aérospatiale, avec un intérêt particulier pour les turbomachines.",
  additionalSummary:
    "Completed a two-year technical degree in physical measurements at IUT Toulouse III with an apprenticeship at CNES in the Antenna Department.",
  additionalSummaryFr:
    "Diplômée d'un BUT Mesures Physiques en alternance à l'IUT Paul Sabatier avec un apprentissage au CNES au sein du Département Antennes.",
  linkedin: "https://www.linkedin.com/in/clara-cassan",
  resumePath: "/resume.pdf",
  graduationYear: "2026",
  department: "MF2E / Energy Dept.",
  departmentFr: "MF2E / Dép. Énergie",
  idNumber: "CC-2026-MF2E",
  quote:
    "Developing rigorous expertise in fluid mechanics and aerodynamics for aerospace innovation.",
  quoteFr:
    "Développer une expertise rigoureuse en mécanique des fluides et aérodynamique au service de l'innovation aérospatiale.",
};

export const NAV: NavItem[] = [
  { id: "welcome", label: "Welcome", labelFr: "Bienvenue", number: "01" },
  { id: "skills", label: "Skills", labelFr: "Compétences", number: "02" },
  { id: "projects", label: "Projects", labelFr: "Projets", number: "03" },
  { id: "engagement", label: "Engagement", labelFr: "Engagement", number: "04" },
  { id: "mobility", label: "Mobility", labelFr: "Mobilité", number: "05" },
  { id: "experience", label: "Career", labelFr: "Parcours", number: "06" },
  { id: "career", label: "Application", labelFr: "Candidature", number: "07" },
  { id: "passions", label: "Passions", labelFr: "Passions", number: "08" },
  { id: "contact", label: "Contact", labelFr: "Contact", number: "09" },
];

export const MOBILITY: MobilityData = {
  languages: [
    {
      code: "FR",
      language: "French",
      languageFr: "Français",
      level: "Bilingual / Native",
      levelFr: "Bilingue / Langue maternelle",
      badge: "Native",
      badgeFr: "Maternelle",
    },
    {
      code: "EN",
      language: "English",
      languageFr: "Anglais",
      level: "Intermediate level",
      levelFr: "Niveau intermédiaire",
      badge: "Working Proficiency",
      badgeFr: "Professionnel",
    },
    {
      code: "ES",
      language: "Spanish",
      languageFr: "Espagnol",
      level: "Intermediate level",
      levelFr: "Niveau intermédiaire",
      badge: "Conversational",
      badgeFr: "Opérationnel",
    },
  ],
  internationalAspirations: {
    title: "International Mobility",
    titleFr: "Mobilité Internationale",
    statement:
      "As part of my engineering curriculum at ENSEEIHT, I am required to complete a mandatory internship abroad lasting a minimum of 9 weeks. This experience represents an opportunity to discover a new professional environment, develop my language skills, and open myself up to new cultures. Several possibilities are available to bring this project to fruition.",
    statementFr:
      "Dans le cadre de ma formation d’ingénieure à l’ENSEEIHT, je dois réaliser un stage obligatoire de 9 semaines minimum à l’étranger. Cette expérience représente une opportunité de découvrir un nouvel environnement professionnel, de développer mes compétences linguistiques, mais également de m’ouvrir à de nouvelles cultures. Plusieurs possibilités s’offrent à moi pour concrétiser ce projet.",
    optionsHint: "Click or tap card to flip for more information",
    optionsHintFr: "Cliquer ou appuyer pour retourner la carte et voir les options",
    options: [
      {
        id: "opt-1",
        number: "01",
        title: "1. Complete my internship within the Liebherr Group",
        titleFr: "1. Réaliser mon stage au sein du groupe Liebherr",
        subtitle: "Liebherr International Industrial Entities",
        subtitleFr: "Entités internationales du groupe Liebherr",
        destinations: ["United States", "China (Shanghai)", "Germany", "Brazil", "Switzerland"],
        destinationsFr: ["États-Unis", "Chine (Shanghai)", "Allemagne", "Brésil", "Suisse"],
        paragraphs: [
          "Currently undertaking my work-study apprenticeship at Liebherr Aerospace in Toulouse, a prime possibility would be to pursue my professional journey within the group, at one of its international entities. As a global group operating across many countries, several destinations could be envisioned, notably the United States, China, Germany, Brazil, or Switzerland.",
          "This option would offer the advantage of pursuing assignments directly related to my current apprenticeship, while discovering the industrial practices and energy challenges of another facility.",
          "During the Sustainability Days organized at Liebherr Aerospace in Toulouse, I had the opportunity to meet several representatives from the group's various international entities. These discussions notably centered on the waste heat recovery project developed in Toulouse. Several representatives showed strong interest in this initiative and raised the possibility of replicating it at their own sites.",
          "I could thus envision completing my internship abroad by contributing to the rollout of this project, studying its adaptation to the specific requirements of another site, and participating in implementing solutions to improve energy performance.",
          "Furthermore, the representative from the Shanghai entity expressed keen interest in the energy consumption monitoring systems developed in Toulouse. Our discussions also opened up the prospect of completing an internship within this entity. This perspective would be particularly valuable to deepen my skills in energy tracking, consumption analysis, and industrial performance optimization.",
        ],
        paragraphsFr: [
          "Étant actuellement en alternance chez Liebherr Aerospace à Toulouse, une première possibilité serait de poursuivre mon expérience professionnelle au sein du groupe, dans l’une de ses entités à l’étranger. Liebherr étant un groupe international implanté dans de nombreux pays, plusieurs destinations pourraient être envisagées, notamment les États-Unis, la Chine, l’Allemagne, le Brésil ou encore la Suisse.",
          "Cette option présenterait l’avantage de poursuivre des missions en lien direct avec mon alternance actuelle, tout en découvrant les pratiques et les enjeux énergétiques d’un autre site industriel.",
          "Lors des journées Sustainability organisées chez Liebherr Aerospace à Toulouse, j’ai eu l’occasion de rencontrer plusieurs représentants des différentes entités internationales du groupe. Ces échanges ont en partie porté sur le projet de récupération de chaleur fatale sur les bancs d'essais développé à Toulouse. Plusieurs représentants se sont montrés particulièrement intéressés par cette démarche et ont évoqué la possibilité de la reproduire sur leurs propres sites.",
          "Je pourrais ainsi envisager de réaliser mon stage à l’étranger en contribuant au déploiement de ce projet, en étudiant son adaptation aux spécificités d’un autre site et en participant à la mise en place de solutions d’amélioration de la performance énergétique.",
          "Par ailleurs, le représentant de l’entité de Shanghai s’est montré très intéressé par les systèmes de supervision des consommations énergétiques développés à Toulouse. Nos échanges ont également permis d’évoquer la possibilité d’effectuer un stage au sein de cette entité. Cette perspective serait particulièrement intéressante pour approfondir mes compétences en suivi énergétique, en analyse des consommations et en optimisation des performances industrielles.",
        ],
        isPending: false,
      },
      {
        id: "opt-2",
        number: "02",
        title: "2. Academic Exchange — University of Buenos Aires (FIUBA)",
        titleFr: "2. Échange académique — Université de Buenos Aires (FIUBA)",
        subtitle: "Facultad de Ingeniería de la Universidad de Buenos Aires (FIUBA)",
        subtitleFr: "Facultad de Ingeniería de la Universidad de Buenos Aires (FIUBA)",
        destinations: ["Argentina (Buenos Aires)"],
        destinationsFr: ["Argentine (Buenos Aires)"],
        paragraphs: [
          "The University of Buenos Aires, through FIUBA (Facultad de Ingeniería de la Universidad de Buenos Aires), represents a tremendous opportunity for my academic and professional journey. Renowned for its academic excellence, it offers cutting-edge education and research in fluid mechanics and energy processes, which perfectly align with my engineering aspirations. I discussed this with Jade Weil, an MF2E graduate in 2024 who completed this exchange in 2023; she strongly recommended the curriculum focused on energy management in transportation.",
          "The courses taught in Spanish will allow me to further strengthen my proficiency in this language, which I studied as my first foreign language (LV1) throughout my academic journey. Furthermore, Argentina, renowned for its rich sporting culture, provides an ideal setting to pursue my athletic training and commitments alongside my studies.",
        ],
        paragraphsFr: [
          "L’Université de Buenos Aires, à travers la FIUBA (Facultad de Ingeniería de la Universidad de Buenos Aires), représente une opportunité exceptionnelle pour mon parcours. Reconnue pour son excellence académique, elle propose des enseignements et une recherche de pointe en mécanique des fluides et en procédés énergétiques, en parfaite adéquation avec mes aspirations professionnelles. J’ai pu échanger avec Jade Weil, diplômée du cursus MF2E en 2024, qui a réalisé cette mobilité en 2023 et qui m'a vivement recommandé le programme axé sur la gestion de l'énergie dans les transports.",
          "Les cours dispensés en espagnol me permettront de perfectionner ma maîtrise de cette langue, que j’ai étudiée en LV1 tout au long de mon parcours scolaire. De plus, l’Argentine, réputée pour sa ferveur sportive, offre un environnement idéal pour concilier mes exigences académiques et la poursuite de mes entraînements sportifs.",
        ],
        isPending: false,
      },
    ],
  },
};

export const CAREER_PACKAGE: CareerPackageData = {
  jobOffer: {
    title: "Turbomachinery Components Engineer (M/F)",
    titleFr: "CDI - Ingénieur Composants Turbomachines (F/H)",
    company: "ArianeGroup",
    companyFr: "ArianeGroup",
    location: "Vernon (27) — Vernon Space Site",
    locationFr: "Vernon (27) — Site ArianeGroup",
    reference: "JR-0019445",
    contract: "Permanent (Full-time) · Executive",
    contractFr: "CDI (Temps plein) · Cadre",
    description:
      "ArianeGroup Mechanical Design Turbomachinery: design, thermomechanical analysis, and validation of turbopump shaft bearings for Ariane 6 (Vulcain 2.1, Vinci) and Prometheus.",
    descriptionFr:
      "Direction Technique Propulsion Liquide chez ArianeGroup : conception, analyses mécaniques, thermiques & vibratoires et qualification des roulements de turbomachines pour Ariane 6 et Prometheus.",
    programs: "Ariane 6 (Vulcain 2.1, Vinci) & Prometheus",
    programsFr: "Ariane 6 (Vulcain 2.1, Vinci) & Prometheus",
    profileMatch: "ENSEEIHT MF2E · Turbomachines & Fluides",
    profileMatchFr: "ENSEEIHT MF2E · Turbomachines & Fluides",
    downloadUrl: "/offre-arianegroup-turbomachines.pdf",
    fileName: "ArianeGroup_Ingenieur_Composants_Turbomachines_JR-0019445.pdf",
    keyMissions: [
      "Bearings & shaft line design and sizing for space turbomachinery",
      "Advanced mechanical, thermal, and vibration simulation analyses",
      "Qualification test supervision and engine integration support",
    ],
    keyMissionsFr: [
      "Conception et dimensionnement des roulements pour turbomachines spatiales",
      "Analyses numériques avancées mécaniques, thermiques et vibratoires",
      "Supervision des essais de qualification et support intégration moteurs",
    ],
  },
  resume: {
    title: "Curriculum Vitae (CV)",
    titleFr: "Curriculum Vitae (CV)",
    description: "Official engineering resume highlighting coursework at ENSEEIHT, dual apprenticeships at Liebherr Aerospace and CNES, and technical proficiencies.",
    descriptionFr: "CV d'ingénieure résumant la formation à l'ENSEEIHT, les deux alternances chez Liebherr Aerospace et au CNES, et la palette technique.",
    downloadUrl: "/resume.pdf",
    fileName: "Clara_Cassan_Resume.pdf",
  },
  coverLetter: {
    title: "Cover Letter",
    titleFr: "Lettre de motivation",
    description: "Dedicated space for your customized cover letter demonstrating aerospace dedication, fluid dynamics expertise, and team integration.",
    descriptionFr: "Espace dédié pour intégrer votre lettre de motivation personnalisée illustrant votre engagement aérospatial et vos compétences techniques.",
    downloadUrl: "/cover-letter.pdf",
    fileName: "Clara_Cassan_Cover_Letter.pdf",
  },
  myJobGlasses: {
    title: "My Job Glasses Interviews",
    titleFr: "Mes entretiens My Job Glasses",
    tag: "CAREER DISCOVERY",
    tagFr: "DÉCOUVERTE MÉTIERS",
    intro:
      "To gain deeper insight into the engineering professions and career opportunities that could open up to me after my studies, I conducted two interviews with engineers working in different domains: one in thermal analysis at ArianeGroup and the other in the materials laboratory at Liebherr Aerospace Toulouse.",
    introFr:
      "Afin de mieux découvrir les métiers et les perspectives professionnelles qui pourraient s'offrir à moi après mes études, j'ai réalisé deux interviews auprès d'ingénieurs exerçant dans des domaines différents : l'un en analyse thermique chez ArianeGroup et l'autre au laboratoire matériaux chez Liebherr Aerospace Toulouse.",
    interviews: [
      {
        id: "sylvain-liebherr",
        title: "Sylvain — Materials Laboratory Engineer (Metals & Composites) at LIEBHERR AEROSPACE Toulouse",
        titleFr: "Sylvain - Ingénieur laboratoire matériaux ( métaux et composite ) chez LIEBHERR AEROSPACE Toulouse",
        interviewee: "Sylvain",
        role: "Materials Laboratory Engineer (Metals & Composites)",
        roleFr: "Ingénieur laboratoire matériaux (métaux et composite)",
        company: "LIEBHERR AEROSPACE Toulouse",
        companyFr: "LIEBHERR AEROSPACE Toulouse",
        tag: "LIEBHERR · MATÉRIAUX",
        tagFr: "LIEBHERR · MATÉRIAUX",
        linkedinUrl: "https://www.linkedin.com/in/lapoutge-sylvain-4162a0102/",
        hasContent: true,
        exchangeType: "In-person exchange",
        exchangeTypeFr: "Entretien présentiel",
        fileUrl: "/interview-sylvain-liebherr.pdf",
        fileName: "Interview_Sylvain_Liebherr_Aerospace.pdf",
        contentTitleFr: "Interview avec Sylvain – Ingénieur laboratoire matériaux chez Liebherr Aerospace Toulouse",
        contentTitle: "Interview with Sylvain – Materials Laboratory Engineer at Liebherr Aerospace Toulouse",
        placeholder: "[ Space reserved for the interview debrief with Sylvain — File or summary to be integrated ]",
        placeholderFr: "[ Espace réservé pour le compte-rendu d'entretien avec Sylvain — Fichier ou synthèse à intégrer ]",
        paragraphsFr: [
          "Dans le cadre de mon échange sur My Job Glasses, j'ai eu l'occasion de rencontrer Sylvain, ingénieur au laboratoire matériaux de Liebherr Aerospace Toulouse, qui possède 21 ans d'expérience dans le domaine des matériaux métalliques et composites.",
          "Lors de cet entretien en présentiel, il m'a fait découvrir les installations du laboratoire ainsi que les différentes activités qui y sont réalisées. J'ai notamment pu observer les équipements utilisés pour la préparation et l'analyse des échantillons : machines de découpe, enceintes de brouillard salin permettant d'étudier la résistance à la corrosion, fours pour les essais thermiques, équipements d'essais mécaniques (traction, torsion), ainsi qu'un microscope électronique à balayage (MEB). Il m'a également présenté les moyens de contrôle des composants électroniques et plusieurs exemples d'échantillons déjà analysés, en m'expliquant les résultats obtenus et les conclusions qui pouvaient en être tirées.",
          "Cet échange m'a permis de mieux comprendre le rôle du laboratoire dans la validation des matériaux et des composants destinés à l'aéronautique, notamment à travers des essais destructifs et non destructifs indispensables pour garantir leur qualité et leur fiabilité. J'ai également découvert un métier très orienté vers les sciences des matériaux, tout en apprenant que des profils issus de formations et de domaines différents pouvaient intégrer ce type de laboratoire. Le laboratoire devrait par ailleurs connaître un agrandissement de ses installations, témoignant du développement de ses activités.",
          "Cette rencontre a été particulièrement intéressante car elle m'a permis de découvrir un métier au sein même de l'entreprise où j'effectue mon alternance, mais dans un domaine différent de celui de mon service actuel. Elle m'a également permis d'élargir ma vision des métiers de l'ingénieur dans l'industrie aéronautique, de découvrir de nouvelles techniques expérimentales et de mieux comprendre les interactions entre matériaux, procédés de fabrication et exigences de performance de la part des compagnies aériennes. Enfin, cet échange m'a montré la diversité des parcours possibles et l'importance de la curiosité et de la polyvalence dans le monde de l'ingénierie.",
        ],
        paragraphs: [
          "As part of my My Job Glasses exchange, I had the opportunity to meet Sylvain, a materials laboratory engineer at Liebherr Aerospace Toulouse with 21 years of experience in metallic and composite materials.",
          "During this in-person interview, he showed me the laboratory facilities and the various activities carried out there. In particular, I was able to observe the equipment used for sample preparation and analysis: cutting machines, salt spray chambers to study corrosion resistance, furnaces for thermal testing, mechanical testing equipment (tensile, torsion), as well as a scanning electron microscope (SEM). He also presented the control methods for electronic components and several examples of previously analyzed samples, explaining the results obtained and the conclusions drawn from them.",
          "This exchange gave me a clearer understanding of the laboratory's role in validating materials and components for the aerospace sector, notably through destructive and non-destructive testing essential to ensure quality and reliability. I also discovered a profession strongly oriented toward materials science, while learning that professionals from varied backgrounds can join this type of laboratory. Furthermore, the laboratory is set to expand its facilities, reflecting the ongoing growth of its activities.",
          "This meeting was especially interesting because it allowed me to discover a role within the very company where I am completing my work-study program, but in a different field from my current department. It broadened my vision of engineering professions in the aerospace industry, introduced me to new experimental techniques, and helped me understand the interactions between materials, manufacturing processes, and airline performance requirements. Finally, this discussion highlighted the diversity of possible career paths and the value of curiosity and versatility in engineering.",
        ],
      },
      {
        id: "sebastien-arianegroup",
        title: "Sébastien — Thermal Analysis Engineer at Ariane Group",
        titleFr: "Sébastien - Ingénieur Analyses Thermiques chez Ariane Group",
        interviewee: "Sébastien Cosmao",
        role: "Thermal Analysis Engineer",
        roleFr: "Ingénieur Analyses Thermiques",
        company: "ArianeGroup",
        companyFr: "ArianeGroup",
        tag: "ARIANEGROUP · THERMIQUE",
        tagFr: "ARIANEGROUP · THERMIQUE",
        linkedinUrl: "https://www.linkedin.com/in/s%C3%A9bastien-cosmao/",
        hasContent: true,
        exchangeType: "Professional exchange",
        exchangeTypeFr: "Échange professionnel",
        contentTitleFr: "Interview avec Sébastien – Ingénieur Analyses Thermiques chez ArianeGroup",
        contentTitle: "Interview with Sébastien – Thermal Analysis Engineer at ArianeGroup",
        paragraphsFr: [
          "Dans le cadre de ma démarche sur My Job Glasses, j'ai eu l'occasion d'échanger avec Sébastien, ingénieur en analyses thermiques chez ArianeGroup, dans le secteur spatial. Son métier consiste principalement à réaliser des modèles et des études thermiques afin de caractériser l'environnement auquel est soumis le lanceur Ariane 6 et de vérifier que ses différents équipements peuvent résister aux sollicitations thermiques rencontrées. Il intervient également dans les analyses de compatibilité thermique entre les satellites et le lanceur, ainsi que dans le dimensionnement thermique d'équipements embarqués sur satellite.",
          "L'entretien s'est bien déroulé et a été très enrichissant. Nous avons d'abord beaucoup échangé sur mon parcours, mes études et mon alternance actuelle chez Liebherr Aerospace, avant de nous intéresser à son propre parcours académique et professionnel. J'ai notamment trouvé intéressant de constater certaines similitudes entre nos expériences, puisque nous avons tous les deux eu l'occasion de découvrir le domaine spatial à travers des activités liées aux antennes. Il m'a ainsi présenté les différentes étapes qui l'ont conduit à son poste actuel, depuis sa formation d'ingénieur en mécanique en Bretagne, complétée par un double diplôme en aérospatial à Montréal, jusqu'à ses premières expériences professionnelles au Canada et son arrivée chez ArianeGroup.",
          "Nous avons également beaucoup discuté des possibilités de poursuite d'études à l'étranger, notamment à travers la réalisation d'un double diplôme. Cette discussion m'a particulièrement intéressée, car je souhaite donner une véritable orientation aérospatiale à mon parcours d'ingénieure. Actuellement en formation à l'ENSEEIHT, avec une spécialisation en mécanique des fluides, énergétique et environnement, je souhaite compléter mes compétences par une coloration dans le domaine spatial, afin de pouvoir ensuite me spécialiser et travailler dans ce secteur. Son expérience à Montréal m'a permis de mieux comprendre l'intérêt d'une mobilité internationale et les opportunités qu'elle peut offrir, aussi bien sur le plan académique que professionnel.",
          "Cette rencontre a été particulièrement inspirante pour moi. Elle m'a permis de découvrir plus concrètement le métier d'ingénieur en analyses thermiques dans le domaine spatial, mais également de mieux visualiser les différentes possibilités d'évolution après mon diplôme. J'ai notamment apprécié la diversité des missions présentées, qui associent modélisation, compréhension des phénomènes physiques, analyse des résultats et travail en équipe.",
          "Enfin, cet échange a renforcé ma motivation à poursuivre mon projet professionnel dans le secteur aérospatial et m'a donné encore davantage envie de rejoindre ArianeGroup. Il m'a surtout permis de prendre du recul sur mon propre parcours et de mieux identifier les choix de formation et les expériences qui pourraient me permettre d'atteindre cet objectif.",
        ],
        paragraphs: [
          "As part of my career exploration on My Job Glasses, I had the opportunity to speak with Sébastien, a thermal analysis engineer at ArianeGroup in the space sector. His role primarily involves developing thermal models and performing numerical simulations to characterize the thermal environments endured by the Ariane 6 launch vehicle, ensuring all on-board systems and equipment withstand the extreme thermal loads encountered during flight. He is also involved in thermal compatibility analyses between payloads/satellites and the launcher, as well as the thermal sizing and qualification of satellite-borne equipment.",
          "The discussion went exceptionally well and proved very enriching. We initially spoke at length about my background, coursework, and current work-study apprenticeship at Liebherr Aerospace, before delving into his own academic and professional journey. I found it particularly interesting to discover meaningful parallels in our experiences, as we both discovered the space sector through antenna-related engineering activities. He detailed the successive milestones leading to his current position, from his mechanical engineering degree in Brittany, supplemented by a specialized aerospace dual degree in Montreal, to his first career roles in Canada and his subsequent arrival at ArianeGroup.",
          "We also spent considerable time discussing opportunities for international study, specifically through dual-degree programs abroad. This part of our conversation resonated strongly with me, as I am dedicated to steering my engineering curriculum toward aerospace. Currently studying at ENSEEIHT with a specialization in fluid mechanics, energy, and environment (MF2E), I intend to complement my technical skill set with a strong space-industry focus, allowing me to build a specialized career in this domain. His experience in Montreal offered valuable perspective on the advantages of international academic mobility and the multifaceted professional avenues it unlocks.",
          "This meeting was thoroughly inspiring. It gave me a tangible, practical understanding of the thermal analysis engineering profession within the space industry, while helping me project future career progression pathways following graduation. I particularly appreciated the diverse scope of missions described, combining physical modeling, deep phenomenological understanding, rigorous data analysis, and multidisciplinary teamwork.",
          "Ultimately, this exchange reinforced my determination to pursue my career ambitions in the aerospace and space sector, further strengthening my desire to join ArianeGroup. Above all, it provided valuable perspective on my own development path, helping me pinpoint the academic choices, specializations, and experiences that will enable me to successfully achieve this ambition.",
        ],
      },
    ],
  },
};

export const SKILL_GROUPS = [
  { name: "All", nameFr: "Tous", count: 25 },
  { name: "Data & Digital", nameFr: "Données & Numérique", count: 5 },
  { name: "Fluids & Energy", nameFr: "Fluides & Énergie", count: 5 },
  { name: "Instrumentation", nameFr: "Instrumentation", count: 6 },
  { name: "Sciences & Quality", nameFr: "Sciences & Qualité", count: 2 },
  { name: "Languages", nameFr: "Langues", count: 3 },
  { name: "Soft skills", nameFr: "Compétences relationnelles", count: 4 },
];

export const SKILLS: SkillItem[] = [
  {
    atomicNumber: 1,
    symbol: "Py",
    name: "Python",
    nameFr: "Python",
    family: "Data & Digital",
    familyFr: "Données & Numérique",
    logo: "/logos/python.svg",
    isBrand: true,
    projects: ["Mathematical Calculations in Bachelor's in Physics-Chemistry"],
    projectsFr: ["Calculs mathématiques en licence physique-chimie"],
  },
  {
    atomicNumber: 2,
    symbol: "Lv",
    name: "LabVIEW",
    nameFr: "LabVIEW",
    family: "Data & Digital",
    familyFr: "Données & Numérique",
    logo: "/logos/labview.svg",
    isBrand: true,
    projects: ["Practiced in BUT Physical Measurements"],
    projectsFr: ["Pratique en BUT Mesures Physiques"],
  },
  {
    atomicNumber: 3,
    symbol: "Bi",
    name: "Power BI",
    nameFr: "Power BI",
    family: "Data & Digital",
    familyFr: "Données & Numérique",
    logo: "/logos/powerbi.svg",
    isBrand: true,
    projects: ["4- Energy & Water Performance Reporting", "Interactive Dashboards & Multi-Site KPIs (Liebherr)"],
    projectsFr: ["4- Reporting Performances Énergétiques & Hydriques", "Tableaux de Bord Interactifs & KPI Multi-Sites (Liebherr)"],
  },
  {
    atomicNumber: 4,
    symbol: "Ex",
    name: "Excel",
    nameFr: "Excel",
    family: "Data & Digital",
    familyFr: "Données & Numérique",
    logo: "/logos/msoffice.svg",
    isBrand: true,
    projects: ["4- Energy & Water Reporting", "Data Structuring & Consumption Modeling", "BUT Physical Measurements"],
    projectsFr: ["4- Reporting Énergie & Eau", "Traitement, Structuration & Analyse de Données", "BUT Mesures Physiques"],
  },
  {
    atomicNumber: 5,
    symbol: "Rp",
    name: "Reporting & KPI",
    nameFr: "Reporting & KPI",
    family: "Data & Digital",
    familyFr: "Données & Numérique",
    logo: "/logos/quality.svg",
    isBrand: false,
    projects: ["4- Energy & Water Reporting", "Environmental & Societal KPI Tracking (Toulouse & Campsas)"],
    projectsFr: ["4- Reporting Énergétique & Hydrique", "Suivi des KPI Environnementaux & Sociétaux (Toulouse & Campsas)"],
  },
  {
    atomicNumber: 6,
    symbol: "Fm",
    name: "Fluid Mechanics",
    nameFr: "Mécanique des Fluides",
    family: "Fluids & Energy",
    familyFr: "Fluides & Énergie",
    logo: "/logos/fluid.svg",
    isBrand: false,
    projects: ["ENSEEIHT MF2E Engineering Program", "Study of Aircraft Air Systems"],
    projectsFr: ["Cycle Ingénieur ENSEEIHT MF2E", "Étude des systèmes d’air sur avions"],
  },
  {
    atomicNumber: 7,
    symbol: "Th",
    name: "Thermodynamics",
    nameFr: "Thermodynamique",
    family: "Fluids & Energy",
    familyFr: "Fluides & Énergie",
    logo: "/logos/energy.svg",
    isBrand: false,
    projects: ["Bachelor's in Physics-Chemistry & ENSEEIHT", "Liebherr"],
    projectsFr: ["Licence Physique-Chimie et ENSEEIHT", "Liebherr"],
  },
  {
    atomicNumber: 8,
    symbol: "Hx",
    name: "Heat Exchangers",
    nameFr: "Échangeurs de Chaleur",
    family: "Fluids & Energy",
    familyFr: "Fluides & Énergie",
    logo: "/logos/energy.svg",
    isBrand: false,
    projects: ["Sizing Study & Implementation of a Heat Exchanger"],
    projectsFr: ["Étude de dimensionnement et mise en place d’un échangeur"],
  },
  {
    atomicNumber: 9,
    symbol: "Em",
    name: "Energy Monitoring",
    nameFr: "Suivi Énergétique",
    family: "Fluids & Energy",
    familyFr: "Fluides & Énergie",
    logo: "/logos/energy.svg",
    isBrand: false,
    projects: ["3- Waste Heat Recovery & Energy Efficiency", "4- Industrial Consumption Tracking (Toulouse & Campsas)"],
    projectsFr: ["3- Efficacité Énergétique & Valorisation Fatale", "4- Suivi des Consommations Multi-Sites (Liebherr)"],
  },
  {
    atomicNumber: 10,
    symbol: "Hy",
    name: "Water Performance",
    nameFr: "Performance Hydrique",
    family: "Fluids & Energy",
    familyFr: "Fluides & Énergie",
    logo: "/logos/fluid.svg",
    isBrand: false,
    projects: ["4- Energy & Water Performance Reporting", "Interactive Water Review & Meter Analysis (Campsas & Toulouse)"],
    projectsFr: ["4- Reporting Performances Énergétiques & Hydriques", "Revue Hydrique sous Power BI & Suivi des Compteurs d'Eau"],
  },
  {
    atomicNumber: 11,
    symbol: "In",
    name: "Instrumentation",
    nameFr: "Instrumentation",
    family: "Instrumentation",
    familyFr: "Instrumentation",
    logo: "/logos/metrology.svg",
    isBrand: false,
    projects: ["Test Bench Positioners Optical Alignment (CNES)", "BUT Physical Measurements"],
    projectsFr: ["Alignement Optique des Positionneurs (CNES)", "BUT Mesures Physiques"],
  },
  {
    atomicNumber: 12,
    symbol: "Me",
    name: "Metrology",
    nameFr: "Métrologie",
    family: "Instrumentation",
    familyFr: "Instrumentation",
    logo: "/logos/metrology.svg",
    isBrand: false,
    projects: ["2- Laser Sight Reference Alignment (CNES)", "BUT Physical Measurements Degree & Sensor Calibration"],
    projectsFr: ["2- Alignement Laser de Référence de Visée (CNES)", "BUT Mesures Physiques & Étalonnage Capteurs"],
  },
  {
    atomicNumber: 13,
    symbol: "An",
    name: "Anechoic Systems",
    nameFr: "Chambres Anéchoïques",
    family: "Instrumentation",
    familyFr: "Instrumentation",
    logo: "/logos/antenna.svg",
    isBrand: false,
    projects: [
      "2- Anechoic Minibase Renovation & Alignment",
      "Characterization of Small Antennas (CNES)",
      "Measurements in CNES Compact Antenna Test Range (BCMA)",
    ],
    projectsFr: [
      "2- Rénovation & Alignement Minibase Anéchoïque",
      "Caractérisation Haute Fréquence des Petites Antennes (CNES)",
      "Mesure dans la Base Compacte de Mesure d’Antenne (BCMA) du CNES",
    ],
  },
  {
    atomicNumber: 14,
    symbol: "At",
    name: "Antenna Systems",
    nameFr: "Systèmes d'Antennes",
    family: "Instrumentation",
    familyFr: "Instrumentation",
    logo: "/logos/antenna.svg",
    isBrand: false,
    projects: ["2- Antenna Under Test (AUT) & Probe Integration", "CNES Antenna Department Apprenticeship"],
    projectsFr: ["2- Intégration Antenne Sous Test (AST) & Sonde", "Alternance au sein du Département Antennes (CNES)"],
  },
  {
    atomicNumber: 15,
    symbol: "Tc",
    name: "Telecommunications",
    nameFr: "Télécommunication",
    family: "Instrumentation",
    familyFr: "Instrumentation",
    logo: "/logos/antenna.svg",
    isBrand: false,
    projects: ["Participation in Measurement Campaigns in CNES Compact Range (BCMA)"],
    projectsFr: ["Participation à différentes campagnes de mesure dans la BCMA du CNES"],
  },
  {
    atomicNumber: 16,
    symbol: "Gp",
    name: "Project Management",
    nameFr: "Gestion de Projet",
    family: "Instrumentation",
    familyFr: "Instrumentation",
    logo: "/logos/quality.svg",
    isBrand: false,
    projects: [
      "1- Fabrication of a Lithium-Ion Battery",
      "2- Anechoic Antenna Measurement Systems",
      "3- Waste Heat Recovery on Compressed Air Test Bench",
      "4- Energy & Water Performance Reporting",
      "Tutored Project in BUT Physical Measurements",
    ],
    projectsFr: [
      "1- Réalisation d’une batterie lithium-ion",
      "2- Alignement optique d’une minibase de mesure anéchoïque",
      "3- Récupération de chaleur fatale sur un banc d'essai d'air comprimé",
      "4- Reporting et suivi des performances énergétiques et hydriques",
      "Projet tutoré en BUT Mesures Physiques",
    ],
  },
  {
    atomicNumber: 17,
    symbol: "El",
    name: "Electrochemistry",
    nameFr: "Électrochimie",
    family: "Sciences & Quality",
    familyFr: "Sciences & Qualité",
    logo: "/logos/physics.svg",
    isBrand: false,
    projects: ["1- Fabrication of a Lithium-Ion Battery", "Bachelor's Degree in Physics-Chemistry"],
    projectsFr: ["1- Réalisation d’une Batterie Lithium-Ion", "Licence Physique-Chimie"],
  },
  {
    atomicNumber: 18,
    symbol: "Qa",
    name: "Quality Assurance",
    nameFr: "Démarche Qualité",
    family: "Sciences & Quality",
    familyFr: "Sciences & Qualité",
    logo: "/logos/quality.svg",
    isBrand: false,
    projects: ["Technical Procedure Codification (CNES)", "Continuous Improvement & Standardized Verification"],
    projectsFr: ["Rédaction des Procédures Techniques (CNES)", "Amélioration Continue & Rigueur Opérationnelle"],
  },
  {
    atomicNumber: 19,
    symbol: "Fr",
    name: "French",
    nameFr: "Français",
    family: "Languages",
    familyFr: "Langues",
    logo: "/logos/languages.svg",
    isBrand: false,
    projects: ["Bilingual Native Communication"],
    projectsFr: ["Langue Maternelle / Bilingue"],
  },
  {
    atomicNumber: 20,
    symbol: "En",
    name: "English",
    nameFr: "Anglais",
    family: "Languages",
    familyFr: "Langues",
    logo: "/logos/languages.svg",
    isBrand: false,
    projects: ["Professional Exchanges"],
    projectsFr: ["Échanges professionnels"],
  },
  {
    atomicNumber: 21,
    symbol: "Es",
    name: "Spanish",
    nameFr: "Espagnol",
    family: "Languages",
    familyFr: "Langues",
    logo: "/logos/languages.svg",
    isBrand: false,
    projects: ["Intermediate Level"],
    projectsFr: ["Niveau intermédiaire"],
  },
  {
    atomicNumber: 22,
    symbol: "Tw",
    name: "Teamwork",
    nameFr: "Travail en équipe",
    family: "Soft skills",
    familyFr: "Compétences relationnelles",
    logo: "/logos/teamwork.svg",
    isBrand: false,
    projects: [
      "Interdisciplinary Engineering Projects (ENSEEIHT)",
      "Cross-Functional Team Collaboration (Liebherr Aerospace & CNES)",
      "Civic Engagement Projects & Team Leadership",
    ],
    projectsFr: [
      "Projets d'ingénierie inter-filières (ENSEEIHT)",
      "Collaboration transverse en entreprise (Liebherr Aerospace & CNES)",
      "Actions d'engagement civique & esprit d'équipe",
    ],
  },
  {
    atomicNumber: 23,
    symbol: "Ay",
    name: "Analytical Thinking",
    nameFr: "Esprit d'analyse",
    family: "Soft skills",
    familyFr: "Compétences relationnelles",
    logo: "/logos/analytical.svg",
    isBrand: false,
    projects: [
      "Energy & Water Consumption Data Modeling (Power BI)",
      "Aerospace Test Bench Thermodynamic Diagnostics",
      "Sensor Metrology & Measurement Uncertainty Assessment",
    ],
    projectsFr: [
      "Modélisation des données énergétiques & hydriques (Power BI)",
      "Diagnostics thermodynamiques sur bancs d'essais aéronautiques",
      "Métrologie des capteurs & évaluation des incertitudes de mesure",
    ],
  },
  {
    atomicNumber: 24,
    symbol: "Cu",
    name: "Curiosity & Lifelong Learning",
    nameFr: "Curiosité & apprentissage continu",
    family: "Soft skills",
    familyFr: "Compétences relationnelles",
    logo: "/logos/curiosity.svg",
    isBrand: false,
    projects: [
      "Dual Apprenticeship in Distinct Aerospace Fields (CNES & Liebherr)",
      "Self-Driven Exploration of Aerodynamics & Turbomachinery",
      "Aviation PPL License Training & Technical Watch",
    ],
    projectsFr: [
      "Double alternance en environnements spatiaux et industriels (CNES & Liebherr)",
      "Exploration active de la mécanique des fluides & turbomachines",
      "Formation pilote privé (PPL) & veille technologique",
    ],
  },
  {
    atomicNumber: 25,
    symbol: "Rf",
    name: "Resilience, Flexibility & Agility",
    nameFr: "Résilience, flexibilité & agilité",
    family: "Soft skills",
    familyFr: "Compétences relationnelles",
    logo: "/logos/agility.svg",
    isBrand: false,
    projects: [
      "Adaptation to High-Paced Industrial & Space Agency Standards",
      "Long-Distance Running & Athletic Endurance Discipline",
      "Multi-Project Management Under Operational Milestones",
    ],
    projectsFr: [
      "Adaptation rapide aux exigences industrielles et spatiales",
      "Discipline d'endurance en course à pied et rigueur sportive",
      "Gestion simultanée de projets aux jalons serrés",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "lithium-ion-battery",
    index: "01",
    title: "1- Fabrication of a Lithium-Ion Battery",
    titleFr: "1- Réalisation d’une batterie lithium-ion",
    kicker: "BUT Physical Measurements · Semester 3 · Tutored Project",
    kickerFr: "BUT Mesures Physiques · Semestre 3 · Projet Tutoré",
    company: "BUT Physical Measurements",
    companyFr: "BUT Mesures Physiques",
    description:
      "As part of the tutored project carried out during Semester 3 of the BUT Physical Measurements program, I manufactured a lithium-ion battery. The objective of this project was to design and assemble an operational battery to better understand its operating principle, chemical composition, and the constraints associated with its implementation.",
    descriptionFr:
      "Dans le cadre du projet tutoré réalisé au semestre 3 du BUT Mesures Physiques, j'ai réalisé la fabrication d’une batterie au lithium. Ce projet avait pour objectif de concevoir et d’assembler une batterie fonctionnelle afin de mieux comprendre son principe de fonctionnement, sa composition ainsi que les contraintes liées à sa mise en œuvre.",
    paragraphs: [
      "As part of the tutored project carried out during Semester 3 of the BUT Physical Measurements program, I manufactured a lithium-ion battery. The objective of this project was to design and assemble an operational battery to better understand its operating principle, chemical composition, and the constraints associated with its implementation.",
      "Through this work, I was able to apply theoretical concepts covered in class in a hands-on manner—particularly in electrochemistry, physical measurements, and laboratory safety—while developing practical skills such as material handling, measurement acquisition, and performance analysis of the resulting battery.",
      "From material preparation to assembly and performance characterization, this project allowed me to deepen my understanding of oxidation-reduction reactions, electrochemical mechanisms, and battery operation, while developing key competencies in experimental procedures, metrology, and performance analysis.",
    ],
    paragraphsFr: [
      "Dans le cadre du projet tutoré réalisé au semestre 3 du BUT Mesures Physiques, j'ai réalisé la fabrication d’une batterie au lithium. Ce projet avait pour objectif de concevoir et d’assembler une batterie fonctionnelle afin de mieux comprendre son principe de fonctionnement, sa composition ainsi que les contraintes liées à sa mise en œuvre.",
      "À travers ce travail, j'ai pu appliquer concrètement les notions théoriques abordées en cours, notamment en électrochimie, en mesures physiques et en sécurité, tout en développant des compétences pratiques telles que la manipulation de matériaux, la réalisation de mesures et l’analyse des performances de la batterie obtenue.",
      "De la préparation des matériaux à l’assemblage et à la caractérisation de ses performances, ce projet m’a permis d’approfondir ma compréhension des réactions d’oxydoréduction, des réactions électrochimiques et du fonctionnement des batteries, tout en développant des compétences en procédés expérimentaux, en mesure et en analyse des performances.",
    ],
    article: {
      label: "For this purpose, we used a scientific paper:",
      labelFr: "Pour cela, on a utilisé un article scientifique :",
      title: "Fabricating Flexible Packaging Batteries in General Chemistry Laboratories",
      journal: "Journal of Chemical Education",
      url: "https://pubs.acs.org/jceda8/article-abstract/98/7/2471/389731/Fabricating-Flexible-Packaging-Batteries-in?redirectedFrom=fulltext",
    },
    rightDescription:
      "A lithium-ion battery consists of two electrodes: a positive electrode in LiMn₂O₄ (LMO) (cathode) and a negative electrode in Lithium titanate (Li₂TiO₃) (anode).",
    rightDescriptionFr:
      "Une batterie lithium-ion est constituée de deux électrodes : une électrode positive en LiMn₂O₄ (LMO) (cathode) et une électrode négative en Lithium titanate (Li₂TiO₃) (anode).",
    rightParagraphs: [
      "A lithium-ion battery consists of two electrodes: a positive electrode in LiMn₂O₄ (LMO) (cathode) and a negative electrode in Lithium titanate (Li₂TiO₃) (anode). These electrodes are composed of materials capable of hosting or releasing lithium ions within their crystal structure.",
      "The electrolyte plays an essential role by facilitating the transport of Li⁺ ions between the two electrodes while being electrically insulating to prevent electron passage. Electrons thus circulate exclusively through the external circuit, enabling the generation or storage of electrical energy.",
      "Its operation relies on the reversible displacement of lithium ions (Li⁺) between these two materials through the electrolyte, accompanied by the transfer of electrons in the external circuit.",
    ],
    rightParagraphsFr: [
      "Une batterie lithium-ion est constituée de deux électrodes : une électrode positive en LiMn₂O₄ (LMO) (cathode) et une électrode négative en Lithium titanate (Li₂TiO₃) (anode). Ces électrodes sont composées de matériaux capables d’accueillir ou de libérer des ions lithium au sein de leur structure cristalline.",
      "L’électrolyte joue un rôle essentiel en assurant le transport des ions Li⁺ entre les deux électrodes tout en étant électriquement isolant afin d’empêcher le passage des électrons. Les électrons circulent ainsi uniquement par le circuit extérieur, ce qui permet la production ou le stockage d’énergie électrique.",
      "Son fonctionnement repose sur le déplacement réversible des ions lithium (Li⁺) entre ces deux matériaux à travers l’électrolyte, accompagné par le transfert d’électrons dans le circuit externe.",
    ],
    image: "/images/battery-flexible-packaging.png",
    features: [
      "Design and assembly of a functional lithium-ion battery",
      "Practical application of electrochemistry and laboratory safety concepts",
      "Physical measurements and performance analysis",
      "Implementation of a peer-reviewed scientific paper (ACS)",
    ],
    featuresFr: [
      "Conception et assemblage d'une batterie fonctionnelle",
      "Application pratique des concepts d'électrochimie et sécurité",
      "Mesures physiques et analyse des performances",
      "Exploitation d'un article scientifique de référence (ACS)",
    ],
    tech: ["Electrochemistry", "Physical Measurements", "Lab Safety", "Redox Reactions", "Characterization"],
    techFr: ["Électrochimie", "Mesures Physiques", "Sécurité", "Oxydoréduction", "Caractérisation"],
    uiType: "battery",
  },
  {
    id: "antenna-measurement-chamber",
    index: "02",
    title: "2- Anechoic Antenna Measurement Systems",
    titleFr: "2- Systèmes de mesure d'antennes en chambre anéchoïque",
    subtitle:
      "Optical alignment project for an anechoic measurement minibase dedicated to high-frequency antenna characterization.",
    subtitleFr:
      "Réalisation d’un projet d’alignement optique d’une minibase de mesure anéchoïque dédiée à la caractérisation haute fréquence des antennes.",
    kicker: "CNES · Antenna Department · Apprenticeship",
    kickerFr: "CNES · Département Antennes · Alternance BUT",
    company: "CNES (French Space Agency)",
    companyFr: "CNES (Agence Spatiale Française)",
    description:
      "Optical alignment project for an anechoic measurement minibase dedicated to high-frequency antenna characterization, followed by RF alignment and initial antenna test measurements.",
    descriptionFr:
      "Réalisation d’un projet d’alignement optique d’une minibase de mesure anéchoïque dédiée à la caractérisation haute fréquence des antennes, suivi de l'alignement RF et des premières mesures.",
    features: [
      "Implementation and drafting of an alignment protocol for the positioners, using a laser and successive adjustments of the different axes.",
      "Continuation of the project with radio-frequency (RF) alignment, required to validate the measurement bench.",
      "Execution of the first antenna characterization measurements in this minibase.",
    ],
    featuresFr: [
      "Mise en œuvre et rédaction d’un protocole d’alignement des positionneurs, à l’aide d’un laser et de réglages successifs des différents axes.",
      "Suite du projet avec l’alignement radiofréquence, nécessaire à la validation du banc de mesure.",
      "Réalisation des premières mesures d'antenne dans cette minibase.",
    ],
    reportLink: {
      label: "Link to my apprenticeship report:",
      labelFr: "Lien vers mon rapport d'alternance :",
      title: "CNES Apprenticeship Report — Minibase Alignment & Metrology",
      titleFr: "Rapport d'alternance CNES — Alignement & Métrologie Minibase",
      url: "/rapport-alternance-cnes.pdf",
    },
    rightParagraphs: [
      "This facility, recently refurbished by the laboratory and composed of an Antenna Under Test (AUT) section and a 'probe' section, was not yet operational. I conducted research to develop, implement, and formalize an alignment procedure. I began by aligning the axes of the probe assembly, then aligned the AUT section using a target reference laser, before achieving relative alignment between both systems. I subsequently carried out the radio-frequency alignment, essential for final validation, and began characterization measurements in the minibase. This provides the laboratory with an additional capability for characterizing compact antennas.",
    ],
    rightParagraphsFr: [
      "Cette installation, récemment rénovée par le laboratoire et composée d’une partie Antenne Sous Test (AST) et d’une partie « sonde », n’était pas encore opérationnelle. J’ai ainsi effectué un travail de recherche afin de développer, mettre en œuvre puis formaliser une procédure d’alignement. J’ai commencé par réaliser l’alignement des axes de la partie sonde puis à aligner la partie AST à l’aide d’un laser servant de référence de visée, avant de réaliser l’alignement relatif des deux ensembles. J'ai ensuite réalisé l’alignement en radiofréquence, indispensable pour valider définitivement l’alignement puis j'ai commencé les mesures de caractérisation dans la minibase. Cela permet au laboratoire d'avoir un moyen supplémentaire pour la caractérisation des petites antennes.",
    ],
    image: "/images/anechoic-chamber-minibase.png",
    tech: ["Instrumentation", "Telecommunications", "Measurement", "Project Management", "Anechoic Chambers"],
    techFr: ["Instrumentation", "Télécommunication", "Mesure", "Gestion de projet", "Chambres Anéchoïques"],
    uiType: "anechoic",
  },
  {
    id: "heat-exchanger-test-bench",
    index: "03",
    title: "3- Waste Heat Recovery on a Compressed Air Test Bench",
    titleFr: "3- Récupération de chaleur fatale sur un banc d'essai d'air comprimé",
    subtitle:
      "Problem: Air exhausted from the test bench retains a high temperature. This thermal energy is currently lost, whereas it could be reused to preheat incoming air.",
    subtitleFr:
      "Problématique : L'air évacué en sortie du banc possède encore une température élevée. Cette énergie thermique est actuellement perdue alors qu'elle pourrait être réutilisée pour préchauffer l'air entrant.",
    kicker: "Liebherr-Aerospace Toulouse · ENSEEIHT Engineering Apprenticeship",
    kickerFr: "Liebherr-Aerospace Toulouse · Alternance Cycle Ingénieur ENSEEIHT",
    company: "Liebherr-Aerospace Toulouse",
    companyFr: "Liebherr-Aerospace Toulouse",
    description:
      "Study and thermal sizing of a heat exchanger installed on a compressed air test bench to recover exhaust waste heat and preheat incoming air, achieving an estimated ~50% heating energy reduction.",
    descriptionFr:
      "Étude et dimensionnement d'un échangeur thermique sur banc d'essai d'air comprimé pour valoriser la chaleur fatale et préchauffer l'air entrant, avec un gain énergétique estimé à environ 50 %.",
    paragraphs: [
      "Liebherr-Aerospace Toulouse designs and manufactures air management systems for the aerospace industry, whose performance is verified using test benches. These facilities require heating the compressed air used during tests, representing substantial energy consumption.",
      "The project consists of studying and sizing a heat exchanger installed between the outlet and inlet of the test bench. My role was to participate in the study and sizing of this heat exchanger to enable heat transfer between the two air flows without mixing them. The outgoing hot air thus transfers part of its energy to incoming compressed air, preheating it before passing into the heating system.",
    ],
    paragraphsFr: [
      "Liebherr-Aerospace Toulouse conçoit et fabrique des systèmes d’air destinés à l'industrie aéronautique, dont les performances sont vérifiées à l'aide de bancs d'essais. Ces installations nécessitent notamment de chauffer l'air comprimé utilisé lors des essais, ce qui représente une consommation énergétique importante.",
      "Le projet consiste à étudier et dimensionner un échangeur thermique installé entre la sortie et l'entrée du banc d'essai. Mon rôle a été de participer à l'étude et au dimensionnement de cet échangeur afin de permettre le transfert de chaleur entre les deux flux d'air, sans les mélanger. L'air chaud sortant cède ainsi une partie de son énergie à l'air comprimé entrant, qui est préchauffé avant son passage dans le système de chauffage.",
    ],
    features: [
      "Heat recovery reduces the energy required to heat incoming air by approximately 50% (project estimate).",
      "Recover thermal energy previously wasted during test bench operations.",
      "Reduce heating-related energy consumption.",
      "Mitigate the environmental impact of test campaigns.",
    ],
    featuresFr: [
      "La récupération de chaleur permet de réduire l'énergie nécessaire au chauffage de l'air entrant d'environ 50 % (estimation du projet).",
      "De valoriser une énergie thermique auparavant perdue.",
      "De réduire les consommations d’énergie liées au chauffage.",
      "De limiter l'impact environnemental des essais.",
    ],
    featuresLabel: "Expected Results & Benefits",
    featuresLabelFr: "Résultats et bénéfices attendus",
    rightParagraphs: [
      "The project consists of studying and sizing a heat exchanger installed between the outlet and inlet of the test bench. My role was to participate in the study and sizing of this heat exchanger to enable heat transfer between the two air flows without mixing them.",
      "The outgoing hot air thus transfers part of its energy to incoming compressed air, which is preheated before passing into the heating system. This thermal recovery achieves an estimated 50% reduction in heating energy requirements.",
    ],
    rightParagraphsFr: [
      "Le projet consiste à étudier et dimensionner un échangeur thermique installé entre la sortie et l'entrée du banc d'essai. Mon rôle a été de participer à l'étude et au dimensionnement de cet échangeur afin de permettre le transfert de chaleur entre les deux flux d'air, sans les mélanger.",
      "L'air chaud sortant cède ainsi une partie de son énergie à l'air comprimé entrant, qui est préchauffé avant son passage dans le système de chauffage. Cette récupération de chaleur permet de réduire d'environ 50 % l'énergie de chauffage nécessaire.",
    ],
    tech: [
      "Thermodynamics & Heat Transfer",
      "Heat Exchanger Study & Sizing",
      "Energy Flow Analysis",
      "Waste Heat Recovery & Energy Efficiency",
    ],
    techFr: [
      "Thermodynamique et transferts thermiques",
      "Étude et dimensionnement d'un échangeur thermique",
      "Analyse des flux énergétiques",
      "Récupération de chaleur fatale et efficacité énergétique",
    ],
    image: "/images/heat-exchanger-cad.png",
    images: [
      "/images/heat-exchanger-cad.png",
      "/images/heat-exchanger-bench.png",
    ],
    uiType: "heat-exchanger",
  },
  {
    id: "energy-water-reporting",
    index: "04",
    title: "4- Reporting and Monitoring of Energy and Water Performance",
    titleFr: "4- Reporting et suivi des performances énergétiques et hydriques",
    subtitle:
      "Context: As part of my apprenticeship at Liebherr-Aerospace Toulouse, I participate in tracking water and energy consumption across the Toulouse and Campsas facilities to enhance resource monitoring, measure environmental and societal performance, and identify optimization pathways.",
    subtitleFr:
      "Contexte : Dans le cadre de mon alternance chez Liebherr-Aerospace Toulouse, je participe au suivi des consommations en eau et en énergie des sites de Toulouse et de Campsas. L'objectif est d'améliorer le suivi des ressources, de mesurer les performances environnementales et sociétales et d'identifier les éventuelles pistes d'optimisation.",
    kicker: "Liebherr-Aerospace Toulouse · Energy Department · Apprenticeship",
    kickerFr: "Liebherr-Aerospace Toulouse · Département Énergie · Alternance Cycle Ingénieur",
    company: "Liebherr-Aerospace Toulouse",
    companyFr: "Liebherr-Aerospace Toulouse",
    description:
      "Comprehensive tracking of energy and water metrics across Toulouse and Campsas industrial facilities, designing Power BI interactive dashboards, and co-creating the corporate water resource review.",
    descriptionFr:
      "Suivi des consommations en eau et en énergie des sites de Toulouse et de Campsas, conception de tableaux de bord interactifs Power BI, suivi des indicateurs KPI et création d'une revue hydrique.",
    paragraphs: [
      "Tools & methods: Advanced use of Power BI for interactive dashboard creation and metrics visualization, Excel for dataset structuring and advanced modeling, and systematic reporting to monitor energy, water, societal, and environmental KPIs.",
    ],
    paragraphsFr: [
      "Outils et méthodes : Utilisation de Power BI (création de rapports interactifs, tableaux de bord et visualisation des indicateurs de consommation), d'Excel (traitement, structuration et analyse des données) et reporting rigoureux des KPI énergétiques, hydriques, sociétaux et environnementaux.",
    ],
    features: [
      "Energy monitoring: collection, processing, and analysis of energy consumption data and KPIs.",
      "Development of analytical reports tracking consumption trends and identifying operational deviations.",
      "Water performance: analysis of water consumption associated with infrastructure and industrial processes.",
      "Tracking and exploitation of water meter readings to improve water resource management.",
      "Deployment of key indicators (KPIs) and co-creation of an interactive Water Review in Power BI.",
    ],
    featuresFr: [
      "Suivi des consommations énergétiques : collecte, traitement et analyse des données de consommation et des KPI.",
      "Élaboration de rapports permettant de suivre l'évolution des consommations et d'identifier les écarts.",
      "Performance hydrique : analyse des consommations d'eau liées aux infrastructures et aux différents processus industriels.",
      "Suivi et exploitation des relevés de compteurs d'eau et amélioration de la gestion des ressources hydriques.",
      "Mise en place d'indicateurs clés (KPI) et participation à la création d'une revue hydrique sous Power BI.",
    ],
    featuresLabel: "Key Missions Completed",
    featuresLabelFr: "Missions Réalisées",
    rightParagraphs: [
      "This work contributes to centralizing and making consumption data across different facilities (Toulouse and Campsas) more accessible.",
      "The creation of reports and performance indicators facilitates tracking, provides a clearer understanding of consumption per building or industrial process, and supports strategic decision-making within the company's environmental initiative.",
    ],
    rightParagraphsFr: [
      "Ce travail contribue à centraliser et rendre plus accessibles les données de consommation des différents sites de Toulouse et de Campsas.",
      "La création de rapports et d'indicateurs permet de faciliter le suivi des performances, de mieux comprendre les consommations par bâtiment ou par processus et d'appuyer la prise de décision dans le cadre de la démarche environnementale de l'entreprise.",
    ],
    tech: [
      "Power BI",
      "Excel",
      "Reporting & KPI",
      "Water Performance",
      "Energy Tracking",
    ],
    techFr: [
      "Power BI",
      "Excel",
      "Reporting & KPI",
      "Performance hydrique",
      "Suivi énergétique",
    ],
    image: "/images/energy-water-reporting-dashboard.png",
    uiType: "reporting",
  },
];

export const ENGAGEMENTS: EngagementItem[] = [
  {
    number: "01",
    title: "Climate Fresk",
    titleFr: "La Fresque du Climat",
    issuer: "Bachelor's Degree in Physics & Chemistry",
    issuerFr: "Licence Physique Chimie",
    year: "Academic Cycle",
    yearFr: "Cycle Universitaire",
    tag: "Environmental Awareness",
    tagFr: "Sensibilisation Climat",
    detail:
      "From the first year of my Bachelor's Degree, I had the opportunity to participate in a \"Climate Fresk\" workshop, in collaboration with other students. This allowed us to become aware of the climate challenges of our time and the issues we will have to face as future engineers.",
    detailFr:
      "Dès la première année de ma Licence, j'ai eu l'opportunité de participer à un atelier de la « Fresque du Climat », en collaboration avec d'autres étudiants. Cela nous a permis de prendre conscience des enjeux climatiques contemporains et des défis que nous aurons à relever en tant que futurs ingénieurs.",
  },
  {
    number: "02",
    title: "The Trial of King Kong",
    titleFr: "Le Procès de King Kong",
    issuer: "ENSEEIHT Awareness Initiative",
    issuerFr: "Sensibilisation ENSEEIHT",
    year: "Engineering Cycle",
    yearFr: "Cycle Ingénieur",
    tag: "Civic & Social Responsibility",
    tagFr: "Sensibilisation & Citoyenneté",
    detail:
      "Also in my first year of engineering school, I was able to attend and participate in the interactive play \"The Trial of King Kong,\" which deals with gender-based and sexual violence (VSS) and its consequences.",
    detailFr:
      "Également au cours de ma première année d'école d'ingénieurs, j'ai pu assister et participer à la pièce de théâtre interactive « Le Procès de King Kong », qui traite des violences sexistes et sexuelles (VSS) et de leurs conséquences.",
  },
  {
    number: "03",
    title: "Les Cordées de la Réussite",
    titleFr: "Les Cordées de la Réussite",
    issuer: "Ministry of National Education",
    issuerFr: "Ministère de l'Éducation Nationale",
    year: "Equal Opportunity",
    yearFr: "Égalité des Chances",
    tag: "Equal Opportunity Mentorship",
    tagFr: "Mentorat Scolaire",
    detail:
      "An inter-ministerial program designed to elevate the educational aspirations of middle and high school students from modest social backgrounds, residing in priority urban neighborhoods or isolated rural areas. I visit the Foix high school to speak about my academic path, my experiences, and the lessons learned. I also provide academic tutoring in scientific subjects.",
    detailFr:
      "Dispositif interministériel visant à accroître l'ambition scolaire des jeunes collégiens et lycéens issus de milieux sociaux modestes résidant dans les quartiers prioritaires de la ville ou en zone rurale isolée. J’interviens au lycée de Foix pour parler de mon parcours scolaire, de mes expériences et des leçons que j’en ai tiré. Je fais également du soutient scolaire dans les matières scientifiques.",
  },
  {
    number: "04",
    title: "Orientation Forums & Open Days",
    titleFr: "Forums d'Orientation & Portes Ouvertes",
    issuer: "IUT Paul Sabatier · Physical Measurements",
    issuerFr: "IUT Paul Sabatier · Mesures Physiques",
    year: "BUT Cycle",
    yearFr: "Cycle BUT",
    tag: "Academic Outreach & Guidance",
    tagFr: "Transmission & Orientation",
    detail:
      "Throughout my BUT in Physical Measurements, I actively took part in academic orientation fairs (such as Infosup) and guided campus visits during Open Days. I presented the curriculum, showcased technical labs, shared my first-hand apprenticeship journey at CNES, and advised high school and university students on further academic pursuits toward prestigious engineering schools.",
    detailFr:
      "Durant mon BUT Mesures Physiques, j'ai participé activement à différents salons et forums d'orientation, notamment au salon Infosup, ainsi qu'à l'accueil et à la visite des locaux lors des Journées Portes Ouvertes. J'ai eu à cœur de présenter en détail la formation, de faire découvrir les ateliers et laboratoires, de partager mon retour d'expérience d'alternante au CNES et de conseiller les lycéens et étudiants sur les opportunités de poursuite d'études en école d'ingénieurs.",
  },
  {
    number: "05",
    title: "Classe Étoile",
    titleFr: "Classe Étoile",
    issuer: "Lycée Toulouse-Lautrec",
    issuerFr: "Lycée Toulouse-Lautrec",
    year: "10th Grade Project Class",
    yearFr: "Classe de Seconde",
    tag: "Solidarity & Collective Commitment",
    tagFr: "Solidarité & Engagement Collectif",
    detail:
      "The Classe Étoile at Lycée Toulouse-Lautrec (Toulouse) is a project-based 10th-grade class focused on collective commitment, solidarity, and cultural or scientific outreach.",
    detailFr:
      "La classe étoile du lycée Toulouse-Lautrec (à Toulouse) est une classe de seconde à projet axée sur l'engagement collectif, la solidarité et l'ouverture culturelle ou scientifique.",
    points: [
      {
        label: "Solidarity commitment",
        text: "students lead associative and charitable initiatives (fundraisers, awareness campaigns, humanitarian projects).",
      },
      {
        label: "Team spirit & autonomy",
        text: "the program fosters group cohesion, self-confidence, work organization, and academic guidance.",
      },
      {
        label: "Strong involvement",
        text: "activities require regular investment, sometimes outside standard school hours or on weekends.",
      },
      {
        label: "Examples of solidarity projects",
        text: "participation in Pink October (Octobre Rose), support for Ligue contre le cancer 31, fundraising for the IRIS association, distribution of Christmas gift boxes to the homeless, and funding school supplies with EDUK&ACTION.",
      },
    ],
    pointsFr: [
      {
        label: "Engagement solidaire",
        text: "les élèves mènent des actions associatives et caritatives (collectes, sensibilisation, projets humanitaires).",
      },
      {
        label: "Esprit d'équipe et autonomie",
        text: "le dispositif vise la cohésion du groupe, la confiance en soi, l'organisation du travail et l'aide à l'orientation.",
      },
      {
        label: "Implication forte",
        text: "les activités demandent un investissement régulier, parfois en dehors des horaires classiques ou le week-end.",
      },
      {
        label: "Exemples de projets menés (actions solidaires)",
        text: "participation à Octobre Rose, soutien à la Ligue contre le cancer 31, collecte de fonds pour l'association IRIS, distribution de coffrets de Noël aux sans-abris ou financement de fournitures scolaires avec EDUK&ACTION.",
      },
    ],
  },
];

export const CERTIFICATIONS = ENGAGEMENTS;

export const TIMELINE: TimelineItem[] = [
  {
    year: "2026 – Present",
    title: "Engineering Degree in Fluid Mechanics, Energy & Environment (MF2E)",
    titleFr: "Diplôme d'Ingénieur Mécanique des Fluides, Énergie & Environnement (MF2E)",
    place: "ENSEEIHT, Toulouse & Liebherr Aerospace Toulouse",
    placeFr: "ENSEEIHT, Toulouse & Liebherr Aerospace Toulouse",
    type: "education",
    typeFr: "Formation & Alternance",
    detail:
      "Specializing in Fluid Mechanics, Energy and Environment (MF2E). Work-study apprenticeship within the Energy Department at Liebherr Aerospace Toulouse: contributing to industrial energy performance monitoring, heat exchanger waste recovery, and Power BI operational cockpits.",
    detailFr:
      "Spécialisation en Mécanique des Fluides, Énergie et Environnement (MF2E). Alternance au sein du Département Énergie de Liebherr Aerospace Toulouse : suivi de la performance énergétique industrielle, valorisation de chaleur fatale et création de cockpits Power BI.",
  },
  {
    year: "2025 – 2026",
    title: "BUT in Physical Measurements (Work-Study Program)",
    titleFr: "BUT Mesures Physiques en Alternance",
    place: "IUT Toulouse III – Paul Sabatier & CNES",
    placeFr: "IUT Toulouse III – Paul Sabatier & CNES",
    type: "education",
    typeFr: "Formation & Alternance",
    detail:
      "Two-year technical degree in physical measurements, combining university coursework with an apprenticeship at CNES in the Antenna Department. Integrated two antenna measurement systems in an anechoic chamber.",
    detailFr:
      "Diplôme technique en mesures physiques alliant formation universitaire et alternance au CNES au Département Antennes. Intégration de deux systèmes de mesure en chambre anéchoïque.",
  },
  {
    year: "July – Aug 2024 & 2025",
    title: "Cashier & Shelf Stocker",
    titleFr: "Hôtesse de Caisse & Employée Libre-Service",
    place: "Intermarché, Gruissan",
    placeFr: "Intermarché, Gruissan",
    type: "experience",
    typeFr: "Expérience Professionnelle",
    detail:
      "Handled customer transactions, assisted with in-store services, and organized product displays, ensuring a clean and efficient shopping environment.",
    detailFr:
      "Gestion des encaissements, accueil et orientation des clients, mise en rayon des produits et garantie d'un environnement fluide et soigné.",
  },
  {
    year: "2024 – 2025",
    title: "Private Tutoring & Childcare",
    titleFr: "Soutien Scolaire & Garde d'Enfants",
    place: "Independent Academic Support",
    placeFr: "Accompagnement Pédagogique Indépendant",
    type: "experience",
    typeFr: "Expérience",
    detail:
      "Provided academic support to students and supervised children, developing communication, patience, and organizational skills.",
    detailFr:
      "Accompagnement pédagogique d'élèves et garde d'enfants, développant l'écoute, la pédagogie, la patience et le sens de l'organisation.",
  },
  {
    year: "2023 – 2025",
    title: "Bachelor's Degree in Physics and Chemistry",
    titleFr: "Licence de Physique-Chimie",
    place: "University Toulouse III – Paul Sabatier",
    placeFr: "Université Toulouse III – Paul Sabatier",
    type: "education",
    typeFr: "Formation",
    detail:
      "Completed two years of a physics and chemistry degree, developing strong scientific and analytical skills.",
    detailFr:
      "Validation de deux années de licence en physique et chimie, renforçant les bases scientifiques, analytiques et expérimentales.",
  },
  {
    year: "2023",
    title: "High School Diploma in Natural Sciences (Baccalauréat)",
    titleFr: "Baccalauréat Général Scientifique",
    place: "Toulouse Lautrec Senior High School",
    placeFr: "Lycée Toulouse Lautrec, Toulouse",
    type: "education",
    typeFr: "Diplôme",
    detail:
      "Graduated with distinction, specializing in Physics-Chemistry and Biology, with additional mathematics.",
    detailFr:
      "Obtention du baccalauréat avec mention, spécialités Physique-Chimie et SVT, avec option mathématiques complémentaires.",
  },
  {
    year: "2023",
    title: "Aeronautics Initiation Certificate (BIA)",
    titleFr: "Brevet d'Initiation Aéronautique (BIA)",
    place: "France",
    placeFr: "France",
    type: "certification",
    typeFr: "Brevet Aéronautique",
    detail:
      "Awarded the BIA with honours, certifying core knowledge of aeronautics and flight principles.",
    detailFr:
      "Obtention du BIA avec mention, validant la maîtrise des principes du vol, de l'aérodynamique et de la mécanique aéronautique.",
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    index: "01 / 04",
    platform: "SPORT",
    label: "Running, Hiking & Bivouac",
    labelFr: "Course à pied, Randonnée & Bivouac",
    caption: "Endurance & Wilderness",
    captionFr: "Endurance & Plein Air",
    detail:
      "Regular distance running, mountain trekking with bivouac camps, and immersion in untamed nature.",
    detailFr:
      "Course à pied régulière, grandes randonnées en montagne avec bivouac et immersion en pleine nature.",
    statNumber: 100,
    statText: "Sports",
    statTextFr: "Sports",
    glowColor: "rgba(55, 118, 171, 0.16)",
  },
  {
    index: "02 / 04",
    platform: "BAKE",
    label: "Artisanal Baking & Pastry",
    labelFr: "Pâtisserie & Créations Gourmandes",
    caption: "Precision & Craft",
    captionFr: "Précision & Création",
    detail:
      "Passion for pastry-making with a focus on crafting artisanal tarts, mastering textures, and creative culinary precision.",
    detailFr:
      "Passion pour la pâtisserie avec la création de tartes, la maîtrise des textures et la précision culinaire.",
    statNumber: 100,
    statText: "Pastry",
    statTextFr: "Pâtisserie",
    glowColor: "rgba(242, 200, 17, 0.16)",
  },
  {
    index: "03 / 04",
    platform: "RUN",
    label: "Half Marathons & Charity Runs",
    labelFr: "Semi-Marathons & Courses Solidaires",
    caption: "Challenge & Solidarity",
    captionFr: "Dépassement & Solidarité",
    detail:
      "Completed the Blagnac Half Marathon and Toulouse Half Marathon, combined with active participation in charity health runs (Octobre Rose & Odysséa).",
    detailFr:
      "Participation au semi-marathon de Blagnac et de Toulouse, combinée à une implication active dans les courses caritatives (Octobre Rose & Odysséa).",
    statNumber: 2,
    statText: "Running",
    statTextFr: "Running",
    glowColor: "rgba(230, 80, 140, 0.16)",
  },
  {
    index: "04 / 04",
    platform: "PPL",
    label: "Aeronautics & Private Pilot Licence",
    labelFr: "Aéronautique & Pilotage (PPL)",
    caption: "Aviation Goal",
    captionFr: "Objectif Aviation",
    detail:
      "Passionate about aeronautics, I wish to begin flight training courses this year to obtain my PPL (Private Pilot Licence).",
    detailFr:
      "Je souhaite cette année commencer les cours pour obtenir mon PPL (Private Pilot Licence).",
    statNumber: 1,
    statText: "PPL",
    statTextFr: "PPL",
    glowColor: "rgba(40, 130, 210, 0.18)",
  },
];

export const ACTIVITIES = [
  {
    title: "Charity Running Events",
    titleFr: "Courses Caritatives",
    desc: "Actively involved in charity running events such as Octobre Rose, and Odysséa in Toulouse, supporting health and social causes.",
    descFr: "Implication active dans des événements sportifs solidaires tels qu'Octobre Rose et Odysséa à Toulouse.",
  },
  {
    title: "Cordées de la Réussite",
    titleFr: "Cordées de la Réussite",
    desc: "Participation in the program supporting and encouraging students in their pursuit of higher education.",
    descFr: "Participation au programme d'accompagnement de collégiens et lycéens vers les études supérieures.",
  },
  {
    title: "Personal Interests",
    titleFr: "Centres d'intérêt",
    desc: "Passionate reader and pastry enthusiast.",
    descFr: "Passionnée de lecture, de course à pied et de pâtisserie maison.",
  },
];
