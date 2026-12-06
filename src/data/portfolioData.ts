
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

  contributions?: string[];
  responsibilities?: string[];
  challenges?: string;
  outcomes?: string;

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
  role: "Information Systems Student | Aspiring System Analyst",

  tagline: "Turning Ideas Into Meaningful Digital Solutions.",

  aboutDescription:
    "I am an Information Systems student at Universitas Negeri Semarang with an interest in system analysis, data analytics, and technology-driven solutions. Through academic projects, organizational experiences, and collaborative initiatives, I continue developing my analytical, technical, and problem-solving skills. I enjoy exploring how technology can address real-world challenges and create meaningful digital solutions.",

  email: "qoulansadida@gmail.com",

  linkedin: "https://linkedin.com/in/qoulansadida",

  github: "https://github.com/qoulansadida",

  cvPath: "/cv-qoulan-sadida.pdf",

  details: [
    {
      label: "University",
      value: "Universitas Negeri Semarang",
    },
    {
      label: "Major",
      value: "Information Systems",
    },
    {
      label: "Areas of Interest",
      value: "System Analysis, Data Analytics & IT Project Management",
    },
    {
      label: "Location",
      value: "Central Java, Indonesia",
    },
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
  // =========================================================
  // PROJECT 01 — FIRA
  // =========================================================
  {
    id: "fira-fintech",
    projectNumber: "PROJECT 01",
    title: "FIRA — Financial Intelligence & Recommendation Assistant",
    category: "AI & FinTech Solution",
    role: "Frontend Developer & UI/UX Designer",
    myRole: "Frontend Developer & UI/UX Designer",

    description:
      "An AI-powered personal finance application designed to help users understand their financial conditions, manage budgets, and explore financial recommendations through interactive features and visual insights.",

    shortDescription:
      "Designing and developing the frontend experience of an AI-powered financial assistant, focusing on intuitive interfaces, financial dashboards, and interactive budgeting features.",

    overview:
      "FIRA (Financial Intelligence & Recommendation Assistant) is an AI-powered personal finance application designed to support smarter financial management. The platform brings together financial monitoring, budgeting, intelligent recommendations, and financial planning through an integrated digital experience.",

    contributions: [
      "Designed user interfaces and user flows to create an intuitive financial management experience.",
      "Developed responsive frontend components and interactive application layouts.",
      "Implemented financial dashboard interfaces and data visualization elements.",
      "Integrated frontend components with backend API services.",
    ],

    responsibilities: [
      "Designed UI/UX layouts and prototypes using Figma.",
      "Translated design concepts into functional frontend interfaces.",
      "Developed responsive components for desktop and mobile experiences.",
      "Implemented dashboard layouts and financial data visualizations.",
      "Supported API integration and frontend-backend communication.",
    ],

    challenges:
      "Presenting financial information and multiple AI-powered features within a clear and accessible interface. This was approached through structured dashboard layouts, visual hierarchy, and user-centered interface design.",

    outcomes:
      "Contributed to the development of an interactive financial assistant interface that brings together financial dashboards, budgeting, and financial planning features in one platform.",

    skills: [
      "Frontend Development",
      "UI/UX Design",
      "Responsive Web Design",
      "API Integration",
      "Data Visualization",
      "Dashboard Development",
    ],

    tools: [
      "Figma",
      "Visual Studio Code",
      "Git",
      "GitHub",
    ],

    features: [
      "Interactive Financial Overview Dashboard",
      "Smart Auditor",
      "Financial Twin",
      "AI Budgeting",
      "What-If Financial Simulator",
      "Financial Goal Planner",
    ],

    image: "/images/projects/fira.png",
    thumbnail: "/images/projects/fira.png",
    liveUrl: PROJECT_LINKS.FIRA.liveUrl,
    githubUrl: PROJECT_LINKS.FIRA.githubUrl,
    detailUrl: PROJECT_LINKS.FIRA.detailUrl,
    projectUrl: PROJECT_LINKS.FIRA.liveUrl,
  },

  // =========================================================
  // PROJECT 02 — SIDDR
  // =========================================================
  {
    id: "sistem-informasi-desa-durian-runtuh",
    projectNumber: "PROJECT 02",
    title: "Sistem Informasi Desa Durian Runtuh (SIDDR)",
    category: "Information Systems & Full-Stack Web Development",
    role: "Frontend & Backend Developer",
    myRole: "Frontend Developer, Backend Developer & Database Management",

    description:
      "A web-based village information system developed to support digital information management and administrative services. The project involves frontend development, backend implementation, database management, and system integration.",

    shortDescription:
      "Developing a web-based village information system through frontend implementation, backend functionality, and structured database management.",

    overview:
      "Sistem Informasi Desa Durian Runtuh (SIDDR) is a web-based information system designed to support village information management and administrative activities. The system integrates user interfaces, application logic, and database operations to organize village-related information within a centralized platform.",

    contributions: [
      "Contributed to both frontend and backend development of the village information system.",
      "Developed user interfaces for information access and administrative functionality.",
      "Implemented server-side functionality and application logic.",
      "Managed database structures and integrated data operations with application features.",
    ],

    responsibilities: [
      "Developed website interfaces using HTML, CSS, and JavaScript.",
      "Implemented backend functionality using PHP.",
      "Managed relational databases using MySQL.",
      "Integrated frontend components with backend processes.",
      "Supported structured data storage, retrieval, and management.",
      "Maintained application functionality and system integration.",
    ],

    challenges:
      "Ensuring effective communication between frontend interfaces, backend processes, and database operations. This was addressed through structured application logic, database integration, and systematic development of system components.",

    outcomes:
      "Contributed to an integrated village information system that connects frontend interfaces, backend functionality, and database management to support digital information and administrative services.",

    skills: [
      "Frontend Development",
      "Backend Development",
      "Full-Stack Web Development",
      "Database Management",
      "Database Integration",
      "System Development",
    ],

    tools: [
      "PHP",
      "MySQL",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Visual Studio Code",
    ],

    features: [
      "Village Information Management",
      "Administrative Data Management",
      "Public Information and Announcements",
      "Database-Driven Application Functionality",
    ],

    image: "/images/projects/SIDDDR.png",
    thumbnail: "/images/projects/SIDDDR.png",
    liveUrl: PROJECT_LINKS.SIDDR.liveUrl,
    githubUrl: PROJECT_LINKS.SIDDR.githubUrl,
    detailUrl: PROJECT_LINKS.SIDDR.detailUrl,
    projectUrl: PROJECT_LINKS.SIDDR.liveUrl,
  },

  // =========================================================
  // PROJECT 03 — STORA
  // =========================================================
  {
    id: "stora-web-development",
    projectNumber: "PROJECT 03",
    title: "Stora",
    category: "Web Development & UI/UX Design",
    role: "Frontend Developer & UI/UX Designer",
    myRole: "Frontend Developer & UI/UX Designer",

    description:
      "A web application project focused on creating a structured and user-friendly digital experience through UI/UX design and frontend development.",

    shortDescription:
      "Designing user interfaces and developing responsive frontend components to create a consistent, accessible, and user-friendly web experience.",

    overview:
      "Stora is a web application project that combines interface design and frontend implementation. The development process focuses on translating visual concepts into functional web pages while maintaining consistency, responsiveness, and usability throughout the application.",

    contributions: [
      "Contributed to UI/UX design and frontend development.",
      "Translated interface concepts into functional web components.",
      "Developed structured layouts and responsive page elements.",
      "Maintained visual consistency across the application's interface.",
    ],

    responsibilities: [
      "Designed user interfaces and page layouts.",
      "Developed frontend components based on design requirements.",
      "Translated visual concepts into functional web interfaces.",
      "Implemented responsive layouts for different screen sizes.",
      "Maintained consistent styling and interface elements.",
      "Refined page structure and user interaction patterns.",
    ],

    challenges:
      "Maintaining consistency between visual design concepts and frontend implementation. This was approached through structured component development, consistent styling, and responsive layout implementation.",

    outcomes:
      "Contributed to a structured and responsive web application interface by combining UI/UX design principles with frontend development.",

    skills: [
      "UI/UX Design",
      "Frontend Development",
      "Wireframing",
      "Prototyping",
      "Responsive Web Design",
      "UI Implementation",
    ],

    tools: [
      "Figma",
      "Visual Studio Code",
      "Git",
      "GitHub",
    ],

    features: [
      "User-Centered Interface Design",
      "Responsive Web Layout",
      "Structured Page Navigation",
      "Consistent Visual Components",
      "Functional Frontend Implementation",
    ],

    image: "/images/projects/stora.png",
    thumbnail: "/images/projects/stora.png",
    liveUrl: PROJECT_LINKS.STORA.liveUrl,
    githubUrl: PROJECT_LINKS.STORA.githubUrl,
    detailUrl: PROJECT_LINKS.STORA.detailUrl,
    projectUrl: PROJECT_LINKS.STORA.liveUrl,
  },

  // =========================================================
  // PROJECT 04 — NARVION
  // =========================================================
  {
    id: "narvion-brand-business",
    projectNumber: "PROJECT 04",
    title: "NARVION — Digital Technology",
    category: "Business Concept & Brand Development",
    role: "Business Concept Developer & Brand Designer",
    myRole: "Business Planning, Brand Identity & Visual Design",

    description:
      "A digital technology company concept developed through business planning, service structuring, and brand identity design. The project focuses on establishing a clear business direction and a consistent visual identity.",

    shortDescription:
      "Developing a digital technology business concept and brand identity through business planning, service development, and visual branding.",

    overview:
      "NARVION — Digital Technology is a business concept project focused on establishing a professional digital technology company identity. The project combines business concept development, service planning, brand positioning, and visual identity design to create a consistent foundation for the company's presentation.",

    contributions: [
      "Developed the company's business concept and positioning.",
      "Contributed to business planning and digital technology service structuring.",
      "Designed the brand's visual identity and creative direction.",
      "Explored visual elements, including color palettes and typography.",
      "Prepared company profile and business presentation materials.",
    ],

    responsibilities: [
      "Developed the business concept and company positioning.",
      "Structured digital technology service offerings.",
      "Designed and refined brand identity elements.",
      "Selected color palettes and typography directions.",
      "Created brand communication and presentation materials.",
      "Organized business information into a professional company profile.",
    ],

    challenges:
      "Establishing a distinctive brand identity while ensuring alignment between the company's business concept and service offerings. This was approached through visual exploration, consistent brand direction, and structured business planning.",

    outcomes:
      "Developed a digital technology company concept supported by a consistent brand identity, structured service offerings, and professional business presentation materials.",

    skills: [
      "Business Concept Development",
      "Business Planning",
      "Brand Identity Design",
      "Visual Branding",
      "Graphic Design",
      "UI/UX Design",
      "Creative Direction",
    ],

    tools: [
      "Figma",
      "Canva",
    ],

    features: [
      "Business Concept and Company Positioning",
      "Brand Identity and Visual Direction",
      "Color Palette and Typography System",
      "Digital Technology Service Planning",
      "Company Profile Development",
      "Business Presentation Design",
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