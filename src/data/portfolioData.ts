export interface ProjectItem {
  id: string;
  projectNumber: string;
  title: string;
  category: string;
  role: string;
  myRole?: string;
  description: string;
  shortDescription: string;
  overview: string;
  skills: string[];
  tools: string[];
  features: string[];
  image: string;
  thumbnail: string;
  liveUrl?: string;
  githubUrl?: string;
  detailUrl?: string;
  projectUrl?: string;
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
  url?: string;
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
// KONFIGURASI URL PROYEK (Mudah diedit di satu tempat)
// =========================================================
export const PROJECT_LINKS = {
  FIRA: {
    liveUrl: "https://fira-financial-assistant.vercel.app/",
    githubUrl: "",
    detailUrl: "",
  },
  SIDDR: {
    liveUrl: "https://sidddr.infinityfree.io/auth/login.php",
    githubUrl: "",
    detailUrl: "",
  },
  STORA: {
    liveUrl: "https://stora-app.vercel.app/login",
    githubUrl: "",
    detailUrl: "",
  },
  NARVION: {
    liveUrl: "https://narvion-digital-technology.vercel.app/",
    githubUrl: "",
    detailUrl: "",
  },
};

// =========================================================
// 4 PROYEK UTAMA (FIRA, SIDDR, STORA, NARVION)
// =========================================================
export const projects: ProjectItem[] = [
  {
    id: "fira-fintech",
    projectNumber: "PROJECT 01",
    title: "FIRA",
    category: "AI & FinTech Solution",
    role: "Frontend Developer & UI Designer",
    myRole: "Frontend Developer & UI Designer",
    description:
      "Pengembangan antarmuka aplikasi asisten keuangan berbasis AI yang dirancang untuk membantu pengguna memahami kondisi keuangan, mengelola anggaran, serta mengeksplorasi rekomendasi finansial melalui fitur interaktif.",
    shortDescription:
      "Pengembangan antarmuka aplikasi asisten keuangan berbasis AI yang dirancang untuk membantu pengguna memahami kondisi keuangan, mengelola anggaran, serta mengeksplorasi rekomendasi finansial melalui fitur interaktif.",
    overview:
      "Pengembangan antarmuka aplikasi asisten keuangan berbasis AI yang dirancang untuk membantu pengguna memahami kondisi keuangan, mengelola anggaran, serta mengeksplorasi rekomendasi finansial melalui fitur interaktif.",
    skills: [
      "Frontend Development",
      "UI/UX Design",
      "Figma",
      "API Integration",
      "Data Visualization",
    ],
    tools: [
      "Frontend Development",
      "UI/UX Design",
      "Figma",
      "API Integration",
      "Data Visualization",
    ],
    features: [
      "Interactive financial overview dashboard",
      "Expense and budget categorization interface",
      "Responsive layout across desktop and mobile devices",
    ],
    image: "/images/projects/fira.png",
    thumbnail: "/images/projects/fira.png",
    liveUrl: PROJECT_LINKS.FIRA.liveUrl,
    githubUrl: PROJECT_LINKS.FIRA.githubUrl,
    detailUrl: PROJECT_LINKS.FIRA.detailUrl,
    projectUrl: PROJECT_LINKS.FIRA.liveUrl,
  },
  {
    id: "sistem-informasi-desa-durian-runtuh",
    projectNumber: "PROJECT 02",
    title: "Sistem Informasi Desa Durian Runtuh (SIDDR)",
    category: "Information Systems & Web Development",
    role: "Backend & System Developer",
    myRole: "Backend & System Developer",
    description:
      "Pengembangan sistem informasi desa berbasis web untuk mendukung pengelolaan informasi dan layanan administrasi desa. Berkontribusi dalam pengembangan backend, pengelolaan basis data, serta integrasi fungsi sistem.",
    shortDescription:
      "Pengembangan sistem informasi desa berbasis web untuk mendukung pengelolaan informasi dan layanan administrasi desa. Berkontribusi dalam pengembangan backend, pengelolaan basis data, serta integrasi fungsi sistem.",
    overview:
      "Pengembangan sistem informasi desa berbasis web untuk mendukung pengelolaan informasi dan layanan administrasi desa. Berkontribusi dalam pengembangan backend, pengelolaan basis data, serta integrasi fungsi sistem.",
    skills: [
      "PHP",
      "MySQL",
      "JavaScript",
      "HTML",
      "CSS",
      "Backend Development",
    ],
    tools: [
      "PHP",
      "MySQL",
      "JavaScript",
      "HTML",
      "CSS",
      "Backend Development",
    ],
    features: [
      "Village resident data management module",
      "Public information and announcement portal",
      "Database integration for structured administrative records",
    ],
    image: "/images/projects/SIDDDR.png",
    thumbnail: "/images/projects/SIDDDR.png",
    liveUrl: PROJECT_LINKS.SIDDR.liveUrl,
    githubUrl: PROJECT_LINKS.SIDDR.githubUrl,
    detailUrl: PROJECT_LINKS.SIDDR.detailUrl,
    projectUrl: PROJECT_LINKS.SIDDR.liveUrl,
  },
  {
    id: "stora-web-development",
    projectNumber: "PROJECT 03",
    title: "Stora",
    category: "Web Development",
    role: "Frontend Developer",
    myRole: "Frontend Developer",
    description:
      "Berkontribusi dalam pengembangan sisi frontend Stora, termasuk implementasi antarmuka berdasarkan rancangan visual dan penyusunan tampilan agar pengalaman pengguna lebih terstruktur.",
    shortDescription:
      "Berkontribusi dalam pengembangan sisi frontend Stora, termasuk implementasi antarmuka berdasarkan rancangan visual dan penyusunan tampilan agar pengalaman pengguna lebih terstruktur.",
    overview:
      "Berkontribusi dalam pengembangan sisi frontend Stora, termasuk implementasi antarmuka berdasarkan rancangan visual dan penyusunan tampilan agar pengalaman pengguna lebih terstruktur.",
    skills: [
      "Frontend Development",
      "UI Implementation",
      "Responsive Design",
    ],
    tools: [
      "Frontend Development",
      "UI Implementation",
      "Responsive Design",
    ],
    features: [
      "Structured frontend interface implementation based on visual design",
      "Responsive page layout across screen sizes",
    ],
    image: "/images/projects/stora.png",
    thumbnail: "/images/projects/stora.png",
    liveUrl: PROJECT_LINKS.STORA.liveUrl,
    githubUrl: PROJECT_LINKS.STORA.githubUrl,
    detailUrl: PROJECT_LINKS.STORA.detailUrl,
    projectUrl: PROJECT_LINKS.STORA.liveUrl,
  },
  {
    id: "narvion-brand-business",
    projectNumber: "PROJECT 04",
    title: "NARVION — Digital Technology",
    category: "Branding, Visual Identity & Business Planning",
    role: "Brand Designer & Business Planner",
    myRole: "Brand Designer & Business Planner",
    description:
      "Perancangan identitas brand untuk inisiatif perusahaan teknologi digital, mencakup pengembangan konsep bisnis, identitas visual, pemilihan warna, tipografi, serta perencanaan layanan teknologi.",
    shortDescription:
      "Perancangan identitas brand untuk inisiatif perusahaan teknologi digital, mencakup pengembangan konsep bisnis, identitas visual, pemilihan warna, tipografi, serta perencanaan layanan teknologi.",
    overview:
      "Perancangan identitas brand untuk inisiatif perusahaan teknologi digital, mencakup pengembangan konsep bisnis, identitas visual, pemilihan warna, tipografi, serta perencanaan layanan teknologi.",
    skills: [
      "Figma",
      "Canva",
      "Brand Identity",
      "Visual Design",
      "Business Planning",
    ],
    tools: [
      "Figma",
      "Canva",
      "Brand Identity",
      "Visual Design",
      "Business Planning",
    ],
    features: [
      "Brand identity concept, color system, and typography exploration",
      "Digital technology service planning and business structuring",
      "High-fidelity visual presentation and UI mockups",
    ],
    image: "/images/projects/Narvion.png",
    thumbnail: "/images/projects/Narvion.png",
    liveUrl: PROJECT_LINKS.NARVION.liveUrl,
    githubUrl: PROJECT_LINKS.NARVION.githubUrl,
    detailUrl: PROJECT_LINKS.NARVION.detailUrl,
    projectUrl: PROJECT_LINKS.NARVION.liveUrl,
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
    projectsInRole: [],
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
        title:
          "E-Zine Edition 1 — Melihat Dunia dengan Lensa: Antara Prestasi, Teknologi, dan Imaji",
        description:
          "This e-zine explores various perspectives on the world through achievements, technological developments, and visual creativity. It presents interesting insights and information in an engaging way, highlighting how technology, innovation, and imagination shape our modern lives.",
        roleOrOutput: "Digital E-Zine",
        url: "https://online.anyflip.com/sstkp/poij/mobile/index.html",
        linkLabel: "Read E-Zine 1",
      },
      {
        title:
          "E-Zine Edition 2 — Melihat Kota dan Kreativitas: Inovasi, Kolaborasi, dan Ekspresi Visual",
        description:
          "This e-magazine explores the concept of Smart City, highlighting the collaboration between technology and nature in creating sustainable urban environments. It also features DKV ScreenShot's creative activities, programs, and organizational insights, as well as the INTERFACE 2025 event, which emphasizes solidarity, collaboration, and positive experiences for new Computer Science students.",
        roleOrOutput: "Digital E-Zine",
        url: "https://online.anyflip.com/sstkp/bsmx/mobile/index.html",
        linkLabel: "Read E-Zine 2",
      },
      {
        title:
          "E-Zine Edition 3 — Mengenal Teknologi, Kreativitas, dan Dunia Jurnalistik",
        description:
          "This e-magazine features informative discussions about Coretax, introduces I-Secret, and explores the activities and roles of the Journalism Division. Through a combination of educational content, organizational insights, and visual storytelling, it provides readers with new knowledge and perspectives on technology, creativity, and journalism.",
        roleOrOutput: "Digital E-Zine",
        url: "https://online.anyflip.com/sstkp/eqyi/mobile/index.html",
        linkLabel: "Read E-Zine 3",
      },
    ],
    highlights: "Published engaging journalistic pieces and student-focused articles.",
    visualDocs: [],
    certificateTitle: "Certificate of Participation",
    certificateUrl:
      "https://drive.google.com/file/d/1ROdoIs-cY13WFvb8XmBnHLfddFGoX2gC/view?usp=sharing",
  },
];

export const certifications: CertificationItem[] = [
  {
    id: "cert-oracle-genai",
    title: "Oracle Cloud Infrastructure Generative AI Certified Professional",
    issuer: "Oracle",
    issuedDate: "2025",
    validUntil: "2027",
    certificateUrl:
      "https://drive.google.com/file/d/1qF4R_2kY3ny0504O-i55O6SP9ve1cpjL/view?usp=sharing",
    isPlaceholder: false,
  },
];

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