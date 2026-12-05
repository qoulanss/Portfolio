export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  shortDescription: string;
  overview: string;
  myRole: string;
  thumbnail: string;
  tools: string[];
  features: string[];
  projectUrl?: string;
}

export interface ExperienceVisualDoc {
  title: string;
  imageUrl: string;
  caption?: string;
  url?: string;
}

export interface ExperienceProjectItem {
  title: string;
  description: string;
  roleOrOutput?: string;
  url?: string;
  linkLabel?: string;
}

export interface ExperienceVisualDoc {
  title: string;
  imageUrl: string;
  caption?: string;
}

export interface ExperienceItem {
  id: string;
  type: string;
  role: string;
  organization: string;
  period: string;
  responsibilities: string[];
  projectsInRole?: ExperienceProjectItem[];
  highlights: string;
  visualDocs?: ExperienceVisualDoc[];
  certificateTitle?: string;
  certificateUrl?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issuedDate: string;
  validUntil: string;
  certificateUrl: string;
  isPlaceholder?: boolean;
}

export const personalInfo = {
  name: "Qoulan Sadida",
  role: "Information Systems Student",
  tagline: "Exploring Data, Systems & Digital Innovation",
  aboutDescription:
    "An Information Systems student at Universitas Negeri Semarang with strong interest in software development, data analytics, system analysis, and digital product design. Continuously learning and building meaningful projects through creativity, analytical thinking, and collaboration.",
  email: "qoulansadida@gmail.com",
  linkedin: "https://linkedin.com/in/qoulansadida",
  github: "https://github.com/qoulansadida",
  cvPath: "/cv-qoulan-sadida.pdf",
  details: [
    { label: "University", value: "Universitas Negeri Semarang" },
    { label: "Major", value: "Information Systems" },
    {
      label: "Areas of Interest",
      value: "Web Development, Data Analytics, System Analysis & UI/UX",
    },
    { label: "Location", value: "Central Java, Indonesia" },
  ],
};

// =========================================================
// 3 PROYEK UTAMA (FIRA, SIDDR, NARVION)
// =========================================================
export const projects: ProjectItem[] = [
  {
    id: "fira-fintech",
    title: "FIRA – Financial Intelligence & Resource Assistant",
    category: "AI & FinTech Solution",
    shortDescription:
      "Smart financial assistant concept and frontend interface designed to support personal financial tracking and insights.",
    overview:
      "A financial assistant application concept focusing on intuitive financial tracking, resource planning, and user-friendly dashboard visualization.",
    myRole: "Frontend Developer & UI Designer",
    thumbnail: "/images/projects/fira.jpg",
    tools: ["Frontend Development", "UI/UX", "Figma"],
    features: [
      "Interactive financial overview dashboard",
      "Expense and budget categorization interface",
      "Responsive layout across desktop and mobile devices",
    ],
    projectUrl: "",
  },
  {
    id: "sistem-informasi-desa-durian-runtuh",
    title: "Sistem Informasi Desa Durian Runtuh (SIDDR)",
    category: "Information Systems & Web App",
    shortDescription:
      "Village information system web application built to streamline administrative services and public data management.",
    overview:
      "A web-based village information system designed to centralize village data, public information, and administrative service workflows.",
    myRole: "Backend & System Developer",
    thumbnail: "/images/projects/durian-runtuh.jpg",
    tools: ["HTML/CSS", "JavaScript", "PHP / Backend", "MySQL"],
    features: [
      "Village resident data management module",
      "Public information and announcement portal",
      "Database integration for structured administrative records",
    ],
    projectUrl: "",
  },
  {
    id: "narvion-brand-business",
    title: "NARVION – Brand Identity, Visual & Business Concept",
    category: "Branding, Visual Identity & Business Planning",
    shortDescription:
      "Comprehensive brand identity, visual design system, and business planning concept for a digital technology initiative.",
    overview:
      "A cohesive branding, visual identity, and business concept exploration combining modern digital aesthetics with structured value proposition planning.",
    myRole: "Brand Designer & Business Planner",
    thumbnail: "/images/projects/narvion.jpg",
    tools: ["Figma", "Canva", "Brand Strategy", "Business Planning"],
    features: [
      "Market positioning, target audience, and business model structuring",
      "Brand identity concept, color system, and typography exploration",
      "High-fidelity visual assets, presentation deck, and UI mockups",
    ],
    projectUrl: "",
  },
];

// =========================================================
// EXPERIENCE & ORGANIZATION
// =========================================================
export const experiences: ExperienceItem[] = [
  {
    id: "exp-1",
    type: "Organization",
    role: "Treasurer & Financial Management",
    organization: "Student Organization — Universitas Negeri Semarang",
    period: "2024 – Present",
    responsibilities: [
      "Managed organizational budgeting, cash flow records, and financial reporting.",
      "Coordinated fund allocation across divisions to ensure transparent accountability.",
    ],
    projectsInRole: [
      {
        title: "Organizational Cash Flow & Budget Tracking System",
        description:
          "Structured financial recording templates and monthly transparency reports across all working programs.",
        roleOrOutput: "Financial Reporting & Budgeting",
      },
    ],
    highlights: "Maintained structured and transparent financial documentation.",
    visualDocs: [],
    certificateTitle: "",
    certificateUrl: "",
  },
  {
    id: "exp-2",
    type: "Committee & Design",
    role: "Publication, Decoration & Documentation (PDD)",
    organization: "September MIPA — Universitas Negeri Semarang",
    period: "September 2025 – December 2025",
    responsibilities: [
      "Designed visual publication assets, event posters, feeds, and digital media content for September MIPA.",
      "Documented event activities and maintained cohesive visual branding across publication channels.",
    ],
    projectsInRole: [
      {
        title: "Awarding Ceremony Publication — September MIPA",
        description:
          "Designed the event publication to announce and celebrate the winners of September MIPA through its awarding ceremony.",
        roleOrOutput: "Publication & Reels",
        url: "https://www.instagram.com/reel/DRJ3KgCiew4/?utm_source=ig_web_copy_link&dmpr=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
        linkLabel: "View on Instagram",
      },
      {
        title: "Organizational Structure — September MIPA",
        description:
          "Designed an organizational structure visual presenting the committee members and their respective roles.",
        roleOrOutput: "Graphic Design & Feed",
        url: "https://www.instagram.com/p/DS1cxx4CSmc/?utm_source=ig_web_copy_link&hvrq=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
        linkLabel: "View on Instagram",
      },
      {
        title: "Guest Star Announcement Poster",
        description:
          "Created the main promotional poster introducing the guest star featured in September MIPA.",
        roleOrOutput: "Promotional Poster",
        url: "https://www.instagram.com/p/DQ8nNZJCTNV/?utm_source=ig_web_copy_link&fqnt=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
        linkLabel: "View on Instagram",
      },
      {
        title: "September MIPA After Movie",
        description:
          "Presented the event highlights and memorable moments through an after-movie video recap.",
        roleOrOutput: "Documentation & Video Recap",
        url: "https://www.instagram.com/reel/Damk2N6JU36/?utm_source=ig_web_copy_link&cnvx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
        linkLabel: "View on Instagram",
      },
    ],
    highlights: "Delivered visual design and publication materials for September MIPA.",
    visualDocs: [
      {
        title: "Awarding Ceremony Publication — September MIPA",
        imageUrl: "/images/experience/september-mipa-awarding.png",
        caption:
          "Designed the event publication to announce and celebrate the winners of September MIPA through its awarding ceremony.",
        url: "https://www.instagram.com/reel/DRJ3KgCiew4/?utm_source=ig_web_copy_link&dmpr=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
      },
      {
        title: "Organizational Structure — September MIPA",
        imageUrl: "/images/experience/september-mipa-struktur.png",
        caption:
          "Designed an organizational structure visual presenting the committee members and their respective roles.",
        url: "https://www.instagram.com/p/DS1cxx4CSmc/?utm_source=ig_web_copy_link&hvrq=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
      },
      {
        title: "Guest Star Announcement Poster",
        imageUrl: "/images/experience/september-mipa-gueststar.png",
        caption:
          "Created the main promotional poster introducing the guest star featured in September MIPA.",
        url: "https://www.instagram.com/p/DQ8nNZJCTNV/?utm_source=ig_web_copy_link&fqnt=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
      },
      {
        title: "September MIPA After Movie",
        imageUrl: "/images/experience/september-mipa-aftermovie.png",
        caption:
          "Presented the event highlights and memorable moments through an after-movie video recap.",
        url: "https://www.instagram.com/reel/Damk2N6JU36/?utm_source=ig_web_copy_link&cnvx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
      },
    ],
    certificateTitle: "Certificate of Committee — September MIPA",
    certificateUrl:
      "https://drive.google.com/file/d/1KB9srz3JUsshW6kUpwWbxx02HSiyTuOa/view?usp=sharing",
  },
  {
    id: "exp-3",
    type: "Committee & Design",
    role: "Design & Creative Team",
    organization: "Bitcamp — Universitas Negeri Semarang",
    period: "2024",
    responsibilities: [
      "Created promotional visual materials, social media graphics, and event branding assets for Bitcamp.",
      "Collaborated with the committee team to align visual communication with event themes.",
    ],
    projectsInRole: [
      {
        title: "Bitcamp Promotional Kit & Visual Assets",
        description:
          "Designed promotional posters, participant guides, and digital banners tailored to Bitcamp's technology theme.",
        roleOrOutput: "Visual Design & Creative Assets",
      },
    ],
    highlights: "Produced event visual designs and promotional assets for Bitcamp.",
    visualDocs: [
      {
        title: "Bitcamp Key Visual & Promotional Poster",
        imageUrl: "https://placehold.co/800x1000/0f172a/38bdf8?text=Bitcamp+Poster",
        caption: "Poster promosi pendaftaran peserta Bitcamp bertema teknologi.",
      },
      {
        title: "Social Media Countdown & Teaser",
        imageUrl: "https://placehold.co/800x800/1e293b/60a5fa?text=Social+Media+Kit",
        caption: "Materi publikasi countdown dan informasi acara di Instagram.",
      },
      {
        title: "Participant Guide & Digital Banner",
        imageUrl: "https://placehold.co/1200x800/0f172a/93c5fd?text=Digital+Banner",
        caption: "Desain banner informasi teknis dan panduan peserta.",
      },
    ],
    certificateTitle: "Certificate of Committee — Bitcamp",
    certificateUrl: "",
  },
  {
    id: "exp-4",
    type: "Journalism & Editorial",
    role: "Journalism Expert Staff",
    organization: "Screenshot Ilkom UNNES — Universitas Negeri Semarang",
    period: "March 2025 – December 2025",
    responsibilities: [
      "Researched, interviewed, and wrote editorial articles and campus event coverage.",
      "Collaborated with the editorial team to publish digital ezine and technology articles.",
    ],
    projectsInRole: [
      {
        title: "E-Zine Edition 1 — Melihat Dunia dengan Lensa: Antara Prestasi, Teknologi, dan Imaji",
        description:
          "This e-zine explores various perspectives on the world through achievements, technological developments, and visual creativity. It presents interesting insights and information in an engaging way, highlighting how technology, innovation, and imagination shape our modern lives.",
        roleOrOutput: "Digital E-Zine",
        url: "https://online.anyflip.com/sstkp/poij/mobile/index.html", // Ganti dengan link E-Zine 1 Anda
        linkLabel: "Read E-Zine 1",
      },
      {
        title: "E-Zine Edition 2 — Melihat Kota dan Kreativitas: Inovasi, Kolaborasi, dan Ekspresi Visual",
        description:
          "This e-magazine explores the concept of Smart City, highlighting the collaboration between technology and nature in creating sustainable urban environments. It also features DKV ScreenShot's creative activities, programs, and organizational insights, as well as the INTERFACE 2025 event, which emphasizes solidarity, collaboration, and positive experiences for new Computer Science students.",
        roleOrOutput: "Digital E-Zine",
        url: "https://online.anyflip.com/sstkp/bsmx/mobile/index.html", // Ganti dengan link E-Zine 2 Anda
        linkLabel: "Read E-Zine 2",
      },
      {
        title: "E-Zine Edition 3 — Mengenal Teknologi, Kreativitas, dan Dunia Jurnalistik",
        description:
          "This e-magazine features informative discussions about Coretax, introduces I-Secret, and explores the activities and roles of the Journalism Division. Through a combination of educational content, organizational insights, and visual storytelling, it provides readers with new knowledge and perspectives on technology, creativity, and journalism.",
        roleOrOutput: "Digital E-Zine",
        url: "https://online.anyflip.com/sstkp/eqyi/mobile/index.html", // Ganti dengan link E-Zine 3 Anda
        linkLabel: "Read E-Zine 3",
      },
    ],
    highlights: "Published engaging journalistic pieces and student-focused articles.",
    visualDocs: [],
    certificateTitle: "Certificate of Participation",
    certificateUrl: "https://drive.google.com/file/d/1ROdoIs-cY13WFvb8XmBnHLfddFGoX2gC/view?usp=sharing",
  },
];

export const certifications: CertificationItem[] = [
  {
    id: "cert-oracle-genai",
    title: "Oracle Cloud Infrastructure Generative AI Certified Professional",
    issuer: "Oracle",
    issuedDate: "2025",
    validUntil: "2027",
    certificateUrl: "https://drive.google.com/file/d/1qF4R_2kY3ny0504O-i55O6SP9ve1cpjL/view?usp=sharing",
    isPlaceholder: false,
  },
];
export interface SkillItem {
  name: string;
  description: string;
  iconName: string;
}

export interface ToolItem {
  name: string;
  category: string;
  iconName: string;
}

// =========================================================
// SKILLS & TOOLS
// =========================================================
export const technicalSkills: SkillItem[] = [
  {
    name: "System Analysis & Design",
    description:
      "Analyzing business workflows, requirements modeling, and designing structured information systems.",
    iconName: "Network",
  },
  {
    name: "Data Analytics & Visualization",
    description:
      "Processing datasets, extracting actionable insights, and presenting clear analytical reports.",
    iconName: "BarChart3",
  },
  {
    name: "Web & Frontend Development",
    description:
      "Building responsive, modern web interfaces and database-driven information systems.",
    iconName: "Code2",
  },
  {
    name: "UI/UX & Brand Design",
    description:
      "Designing intuitive user interfaces, visual identities, and engaging publication assets.",
    iconName: "Layout",
  },
  {
    name: "Database Management",
    description:
      "Structuring relational databases, SQL querying, and maintaining data integrity.",
    iconName: "Database",
  },
  {
    name: "Financial Budgeting & Reporting",
    description:
      "Managing organizational cash flow records, budget allocation, and transparent financial reports.",
    iconName: "Wallet",
  },
];

export const toolsList: ToolItem[] = [
  {
    name: "Figma",
    category: "UI/UX & Prototyping",
    iconName: "Figma",
  },
  {
    name: "VS Code",
    category: "Code Editor",
    iconName: "Code2",
  },
  {
    name: "MySQL",
    category: "Database",
    iconName: "Database",
  },
  {
    name: "Git & GitHub",
    category: "Version Control",
    iconName: "GitBranch",
  },
  {
    name: "Canva",
    category: "Graphic Design",
    iconName: "Palette",
  },
  {
    name: "Microsoft Excel",
    category: "Data & Finance",
    iconName: "FileSpreadsheet",
  },
  {
    name: "Notion / Docs",
    category: "Editorial & Documentation",
    iconName: "FileText",
  },
  {
    name: "CapCut / Premiere",
    category: "Media & Video",
    iconName: "Film",
  },
];