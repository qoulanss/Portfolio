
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
  bgImage?: string;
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
  tagline: "Turning Ideas Into Meaningful Digital Solutions.",
  aboutDescription:
    "I am an Information Systems student at Universitas Negeri Semarang with a strong interest in system analysis, data analytics, and IT project management. Throughout my academic journey, I have explored various aspects of information technology, from analyzing business processes and designing information systems to developing web applications and working with databases. I enjoy combining analytical thinking, technical skills, and creativity to understand problems and develop practical digital solutions. I am continuously learning and seeking opportunities to grow through academic projects, organizational experiences, and collaborative work",
  email: "qoulansadida@gmail.com",
  linkedin: "https://www.linkedin.com/in/qoulan-sadida-a43b92321/",
  github: "https://github.com/qoulanss",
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
    githubUrl: "https://github.com/Dhifansa/Fira-AI",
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
// 4 FEATURED PROJECTS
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
      "An AI-powered personal finance application that helps users monitor their financial activities, manage budgets, and make informed financial decisions through interactive dashboards and personalized financial insights.",

    shortDescription:
      "Designed and developed the frontend of an AI-powered financial assistant, focusing on intuitive interfaces, interactive dashboards, and user-friendly financial management features.",

    overview:
      "FIRA (Financial Intelligence & Recommendation Assistant) is a digital financial management platform designed to help users better understand and manage their personal finances. It brings together financial monitoring, budgeting, financial recommendations, and planning tools in an integrated application.",

    contributions: [
      "Designed user interfaces and user flows to create an intuitive financial management experience.",
      "Translated UI/UX designs into functional and responsive frontend components.",
      "Developed financial dashboard interfaces to present financial information clearly.",
      "Implemented interactive layouts for budgeting and financial planning features.",
      "Contributed to frontend and backend API integration.",
    ],

    responsibilities: [
      "Created interface designs and prototypes using Figma.",
      "Developed reusable frontend components and page layouts.",
      "Implemented responsive interfaces for different screen sizes.",
      "Structured dashboard layouts and financial data visualizations.",
      "Integrated frontend components with available backend API services.",
    ],

    challenges:
      "Designing an intuitive interface for an application with multiple financial features and different types of financial information. This required careful consideration of information hierarchy, interface consistency, and user experience.",

    outcomes:
      "Contributed to an integrated financial assistant interface that brings together financial monitoring, budgeting, and planning features in a more accessible digital experience.",

    skills: [
      "Frontend Development",
      "UI/UX Design",
      "Responsive Web Design",
      "API Integration",
      "Dashboard Development",
      "Data Visualization",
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
    category: "Information Systems & Web Development",
    role: "Frontend & Backend Developer",
    myRole: "Frontend Developer, Backend Developer & Database Management",

    description:
      "A web-based village information system designed to support the management of village information and administrative data through an integrated digital platform.",

    shortDescription:
      "Developing a village information system by implementing frontend interfaces, backend functionality, and structured database management to support digital information administration.",

    overview:
      "Sistem Informasi Desa Durian Runtuh (SIDDR) is a web-based information system developed to support village information management and administrative activities. The project focuses on integrating application interfaces, backend processes, and relational database management into a centralized information system.",

    contributions: [
      "Contributed to the design and development of the village information system.",
      "Developed frontend interfaces to support information access and administrative activities.",
      "Implemented backend functionality to process application data.",
      "Designed and managed relational database structures using MySQL.",
      "Integrated application components with database operations.",
    ],

    responsibilities: [
      "Developed website interfaces using HTML, CSS, and JavaScript.",
      "Implemented server-side functionality using PHP.",
      "Designed and managed database structures using MySQL.",
      "Connected frontend interfaces with backend application processes.",
      "Implemented data storage, retrieval, and management functionality.",
      "Tested and refined application components to support system functionality.",
    ],

    challenges:
      "Integrating frontend interfaces, backend processes, and database operations into a consistent information system. This required structured application development, database organization, and coordination between system components.",

    outcomes:
      "Contributed to a functional web-based village information system that integrates user interfaces, application logic, and database management to support digital village information administration.",

    skills: [
      "System Development",
      "Frontend Development",
      "Backend Development",
      "Database Design",
      "Database Management",
      "Full-Stack Web Development",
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
  title: "Stora — Storage & Moving Service Platform",
  category: "Information Systems & Web Development",
  role: "Frontend Developer",
  myRole: "Frontend Developer",

  description:
    "A web-based storage and moving service platform designed to help students and urban workers conveniently store and manage their belongings when relocating or temporarily leaving their accommodations.",

  shortDescription:
    "Developing a web-based storage and moving service platform that simplifies item storage, service booking, and delivery management through an accessible digital experience.",

  overview:
    "Stora is a web-based platform that provides temporary storage and moving assistance for students and workers, particularly those living in rented rooms or boarding houses. The platform allows customers to book storage or moving services, schedule item pickups, estimate service costs, make payments, and track their orders. It also provides administrative features to manage customer orders, storage partners, and service operations.",

  contributions: [
    "Contributed to the frontend development of the Stora web application.",
    "Translated system requirements and interface designs into functional web pages.",
    "Developed user interfaces for customer-facing application features.",
    "Implemented structured page layouts and interactive interface components.",
    "Supported the development of a consistent and user-friendly application experience.",
  ],

  responsibilities: [
    "Developed frontend interfaces based on system requirements.",
    "Implemented page layouts and reusable interface components.",
    "Translated UI designs into functional web interfaces.",
    "Developed responsive layouts for different screen sizes.",
    "Refined interface elements to improve usability and visual consistency.",
    "Collaborated with team members during application development.",
  ],

  challenges:
    "Developing an interface that accommodates different user roles and service workflows, including storage bookings, moving requests, and order tracking. This required organizing information clearly and ensuring that application features were accessible and easy to navigate.",

  outcomes:
    "Contributed to the development of a web-based storage and moving service platform that connects customer booking activities with administrative service management.",

  skills: [
    "Frontend Development",
    "UI Implementation",
    "UI/UX Design",
    "Responsive Web Design",
    "System Requirements Understanding",
    "Team Collaboration",
  ],

  tools: [
    "Figma",
    "Visual Studio Code",
    "Git",
    "GitHub",
  ],

  features: [
    "Customer Registration & Login",
    "Storage & Moving Service Booking",
    "Service Cost Estimation Calculator",
    "Online Payment",
    "Order Status Tracking",
    "Storage Partner Registration",
    "Order & Partner Management (Admin)",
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
    category: "Business Planning & Brand Development",
    role: "Business Concept Developer & Brand Designer",
    myRole: "Business Planning, Brand Identity & Visual Design",

    description:
      "A digital technology business concept developed through business planning, service development, and brand identity design to establish a clear business direction and professional brand presence.",

    shortDescription:
      "Developed a digital technology business concept through service planning, business strategy, organizational planning, and visual brand identity.",

    overview:
      "NARVION — Digital Technology is a business concept project focused on developing a technology service company. The project explores business opportunities in digital solutions through service planning, business strategy, organizational structure, and brand identity development.",

    contributions: [
      "Contributed to the development of the company's business concept and positioning.",
      "Participated in identifying and structuring digital technology service offerings.",
      "Developed visual brand identity and creative direction.",
      "Explored color palettes, typography, and visual communication elements.",
      "Prepared company profile and business presentation materials.",
    ],

    responsibilities: [
      "Developed and refined the business concept.",
      "Structured proposed digital technology services.",
      "Contributed to business planning and organizational structure.",
      "Designed brand identity and visual communication materials.",
      "Selected color palettes and typography directions.",
      "Organized company information into presentation materials.",
    ],

    challenges:
      "Aligning the business concept, proposed services, and visual identity into a consistent company profile. This involved balancing business planning with visual communication and brand positioning.",

    outcomes:
      "Contributed to a structured digital technology business concept supported by defined service offerings, organizational planning, and a consistent visual brand identity.",

    skills: [
      "Business Concept Development",
      "Business Planning",
      "Service Development",
      "Organizational Planning",
      "Brand Identity Design",
      "Visual Communication",
    ],

    tools: [
      "Figma",
      "Canva",
    ],

    features: [
      "Business Concept and Company Positioning",
      "Digital Technology Service Planning",
      "Organizational Structure",
      "Brand Identity and Visual Direction",
      "Color Palette and Typography System",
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
    role: "Treasurer",
    organization: "Screenshot Ilkom UNNES — Universitas Negeri Semarang",
    period: "March 2026 – December 2026",
    responsibilities: [
      "Prepared and managed activity budgets (RAB) to support organizational financial planning.",
      "Managed organizational cash flow, including income, expenditures, and transaction records.",
      "Monitored budget allocation and tracked financial activities using Google Sheets.",
      "Prepared and organized financial accountability reports (SPJ) and supporting documentation.",
      "Oversaw financial administration to maintain accurate records and accountability.",
    ],
    projectsInRole: [
      {
        title: "Budget Planning & Allocation",
        description:
          "Prepared and managed activity budgets (RAB), including expense planning and budget allocation for organizational programs.",
        roleOrOutput: "Budget Planning & Financial Allocation",
      },
      {
        title: "Cash & Transaction Management",
        description:
          "Managed organizational cash records, monitored income and expenditures, and maintained transaction records using Google Sheets.",
        roleOrOutput: "Cash Management & Transaction Tracking",
      },
      {
        title: "Financial Accountability Reporting",
        description:
          "Prepared financial accountability reports (SPJ) and organized supporting records to ensure accurate financial documentation.",
        roleOrOutput: "Financial Reporting & Documentation",
      },
      {
        title: "Financial Recapitulation & Monitoring",
        description:
          "Maintained financial recapitulations and monitored budget utilization to support organizational financial oversight.",
        roleOrOutput: "Financial Monitoring & Google Sheets",
      },
    ],
    highlights: "Managed end-to-end organizational financial operations, covering budget planning (RAB), cash management, transaction tracking, and financial accountability reporting (SPJ) using Google Sheets.",
    bgImage: "/images/experience/bg-treasurer.png",
    visualDocs: [],
    certificateTitle: "",
    certificateUrl: "",
  },
  {
    id: "exp-2",
    type: "Organization",
    role: "Journalism Expert Staff",
    organization: "Screenshot Ilkom UNNES — Universitas Negeri Semarang",
    period: "March 2025 – December 2025",
    responsibilities: [
      "Conducted on-site coverage of campus events and organizational activities.",
      "Interviewed sources and gathered information for journalistic content.",
      "Researched and wrote editorial articles for digital publications.",
      "Contributed to the creation and publication of digital e-zines, including journalistic and technology-related content.",
    ],
    projectsInRole: [],
    highlights: "Contributed to digital journalism through event coverage, interviews, editorial writing, and e-zine publications.",
    bgImage: "/images/experience/bg-jurnalistik.png",
    visualDocs: [
      {
        title:
          "E-Zine Edition 1 — Melihat Dunia dengan Lensa: Antara Prestasi, Teknologi, dan Imaji",
        imageUrl: "/images/experience/jurnalistik-1.jpg",
        caption:
          "Explores various perspectives on achievements, technological developments, and visual creativity, highlighting how technology and innovation shape modern life.",
        url: "https://online.anyflip.com/sstkp/poij/mobile/index.html",
      },
      {
        title:
          "E-Zine Edition 2 — Melihat Kota dan Kreativitas: Inovasi, Kolaborasi, dan Ekspresi Visual",
        imageUrl: "/images/experience/jurnalistik-2.png",
        caption:
          "Explores the Smart City concept, DKV ScreenShot's creative activities, and the INTERFACE 2025 event for new Computer Science students.",
        url: "https://online.anyflip.com/sstkp/bsmx/mobile/index.html",
      },
      {
        title:
          "E-Zine Edition 3 — Mengenal Teknologi, Kreativitas, dan Dunia Jurnalistik",
        imageUrl: "/images/experience/jurnalistik-3.png",
        caption:
          "Features discussions on Coretax, introduces I-Secret, and explores the roles of the Journalism Division through visual storytelling.",
        url: "https://online.anyflip.com/sstkp/eqyi/mobile/index.html",
      },
      {
        title: "Event Coverage — Lentera Kasih 2025 (HIMA Ilkom UNNES)",
        imageUrl: "/images/experience/jurnalistik-4.png", 
        caption:
          "Covered Lentera Kasih 2025, a social outreach and charity event organized by HIMA Ilkom UNNES at Panti Asuhan Al-Qadri Semarang, documenting community engagement and key moments.",
        url: "https://youtu.be/O7R9DEnfo0A?si=9B36eheNRWqCPRAh", 
      },
      {
        title: "Show Up Vol. 3 — Nutritionists in the Free Nutritious Meal (MBG) Program",
        imageUrl: "/images/experience/jurnalistik-5.png", 
        caption:
          "Examines the public debate surrounding Deputy Speaker Cucun Ahmad Syamsurijal's controversial statement on whether nutritionists are needed in Indonesia's Free Nutritious Meal (MBG) program and why the issue went viral.",
        url: "https://www.instagram.com/reel/DSCucIHCaRP/?gwpx=MTlpczIzMmxqeWNodg==", 
      },
    ],
    certificateTitle: "Certificate of Participation",
    certificateUrl:
      "https://drive.google.com/file/d/1ROdoIs-cY13WFvb8XmBnHLfddFGoX2gC/view?usp=sharing",
  },
  {
    id: "exp-3",
    type: "Media & Creative Volunteer",
    role: "Publication, Decoration & Documentation (PDD)",
    organization: "September MIPA — Universitas Negeri Semarang",
    period: "September 2025 – December 2025",
    responsibilities: [
      "Captured on-site event activities through real-time photo documentation.",
      "Created live reports to share event updates with the audience.",
      "Designed social media feed posts and visual publication materials.",
      "Supported event documentation and visual communication across publication channels.",
    ],
    projectsInRole: [],
    highlights: "Delivered real-time event documentation, live reporting, and social media visual designs for September MIPA.",
    bgImage: "/images/experience/bg-sepmip.png",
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
      {
        title: "Live Event Reporting & Coverage",
        imageUrl: "/images/experience/september-mipa-live-report.jpeg",
        caption:
          "Conducting real-time live reporting on-site during September MIPA to deliver engaging updates and digital coverage across the event's official social media channels.",
        url: "",
      },
    ],
    certificateTitle: "Certificate of Committee — September MIPA",
    certificateUrl:
      "https://drive.google.com/file/d/1KB9srz3JUsshW6kUpwWbxx02HSiyTuOa/view?usp=sharing",
  },
  {
    id: "exp-4",
    type: "Media & Creative Volunteer",
    role: "Publication, Decoration & Documentation (PDD)",
    organization: "Bitcamp — Universitas Negeri Semarang",
    period: "April 2025 – May 2025",
    responsibilities: [
      "Captured event activities through on-site photo documentation.",
      "Created live reports to communicate event highlights and updates.",
      "Designed committee identification cards (ID cards) for event participants or committee members.",
      "Supported visual communication and event publication needs.",
    ],
    projectsInRole: [],
    highlights: "Supported event publication through on-site documentation, live reporting, and committee ID card design.",
    bgImage: "/images/experience/bg-bitcamp.png",
    visualDocs: [
      {
        title: "Bitcamp Official ID Card — Front Design",
        imageUrl: "/images/experience/bitcamp-1.png",
        caption:
          "Designed the front layout of the official committee and participant ID card for Bitcamp, establishing a clean visual hierarchy and cohesive event branding.",
        url: "https://drive.google.com/file/d/1f3BW-2DTpSxeBsRxcfRDlEVxkBpeuTDD/view?usp=sharing",
      },
      {
        title: "Bitcamp Official ID Card — Back Design",
        imageUrl: "/images/experience/bitcamp-2.png",
        caption:
          "Created the reverse side of the Bitcamp ID card, integrating event guidelines, emergency contact details, and aligned brand elements for functional clarity.",
        url: "https://drive.google.com/file/d/10vBvzeHzfBgI4bkuwX0iLCc7CeY5ji7j/view?usp=sharing",
      },
      {
        title: "On-Site Event Documentation",
        imageUrl: "/images/experience/bitcamp-3.jpeg",
        caption:
          "Capturing key moments and crowd dynamics on camera during Bitcamp sessions as part of the Publication, Decoration, and Documentation (PDD) team.",
        url: "",
      },
    ],
    certificateTitle: "Certificate of Committee — Bitcamp",
    certificateUrl:
      "https://drive.google.com/file/d/1UTH_zlVIDXdtEUOy8SwWWfFGBWQAzxX4/view?usp=sharing",
  },
];

export const certifications: CertificationItem[] = [
  {
    id: "cert-oracle-genai",
    title: "Oracle Cloud Infrastructure 2025 Certified Generative AI Professional",
    issuer: "Oracle",
    issuedDate: "October 29, 2025",
    validUntil: "October 29, 2027",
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
    name: "System Analysis & Requirements",
    description:
      "Understanding business processes, identifying system requirements, and translating user needs into structured system solutions.",
    iconName: "Network",
  },
  {
    name: "Data Analysis & Research",
    description:
      "Exploring datasets, conducting data analysis, and interpreting findings to support research and decision-making.",
    iconName: "BarChart3",
  },
  {
    name: "Web Development",
    description:
      "Developing web interfaces and implementing frontend and backend functionalities for information system projects.",
    iconName: "Code2",
  },
  {
    name: "UI/UX & Visual Design",
    description:
      "Creating user interface designs, wireframes, prototypes, and visual materials for digital products and publications.",
    iconName: "Layout",
  },
  {
    name: "Database & Data Management",
    description:
      "Working with relational databases, managing structured data, and performing basic database operations using MySQL.",
    iconName: "Database",
  },
  {
    name: "Financial Administration & Reporting",
    description:
      "Managing organizational budgets, cash records, transaction tracking, and financial accountability reports using Google Sheets.",
    iconName: "Wallet",
  },
];

export const toolsList: ToolItem[] = [
  {
    name: "Figma",
    category: "UI/UX Design & Prototyping",
    iconName: "Figma",
  },
  {
    name: "Visual Studio Code",
    category: "Code Editor",
    iconName: "Code2",
  },
  {
    name: "MySQL",
    category: "Database Management",
    iconName: "Database",
  },
  {
    name: "Git & GitHub",
    category: "Version Control",
    iconName: "GitBranch",
  },
  {
    name: "Canva",
    category: "Graphic Design & Publication",
    iconName: "Palette",
  },
  {
    name: "Google Sheets",
    category: "Data & Financial Management",
    iconName: "FileSpreadsheet",
  },
  {
    name: "Microsoft Office",
    category: "Productivity & Documentation",
    iconName: "FileText",
  },
  {
    name: "CapCut",
    category: "Video Editing & Content Creation",
    iconName: "Film",
  },
];