"use client";

import React, { useState, useEffect } from "react";
import {
  User,
  ArrowUpRight,
  Download,
  Linkedin,
  Github,
  Mail,
  Database,
  Code2,
  Figma,
  FileSpreadsheet,
  GitBranch,
  Palette,
  Award,
  GraduationCap,
  Briefcase,
  X,
  CheckCircle2,
  ExternalLink,
  Send,
  Calendar,
  Layers,
  BarChart3,
  Cpu,
  Globe,
  Image as ImageIcon,
  FolderKanban,
} from "lucide-react";
import {
  personalInfo,
  projects,
  experiences,
  certifications,
  ProjectItem,
  ExperienceItem,
} from "@/data/portfolioData";

const toolDock = [
  { name: "Python", icon: Code2 },
  { name: "SQL", icon: Database },
  { name: "Figma", icon: Figma },
  { name: "Excel", icon: FileSpreadsheet },
  { name: "Canva", icon: Palette },
  { name: "GitHub", icon: GitBranch },
];


const skillCategories = [
  {
    title: "System Analysis & Design",
    subtitle: "Systems Development & Business Process",
    icon: BarChart3,
    items: [
      "System Requirements Analysis",
      "Business Process Analysis",
      "UML & DFD Modeling",
      "Database Design & ERD",
      "Wireframing & Prototyping",
      "User Flow Design",
    ],
  },
  {
    title: "Data & Database",
    subtitle: "Data Analytics & Information Management",
    icon: Database,
    items: [
      "Data Analysis & Interpretation",
      "SQL & MySQL Database",
      "Data Preprocessing",
      "Data Visualization",
      "Sentiment Analysis",
      "Classification Modeling (Naïve Bayes)",
    ],
  },
  {
    title: "Web Development",
    subtitle: "Frontend & Backend Development",
    icon: Code2,
    items: [
      "Frontend Development",
      "Backend Development",
      "HTML, CSS & JavaScript",
      "React.js / Next.js",
      "PHP",
      "REST API Integration",
      "Git & GitHub",
    ],
  },
  {
    title: "Design & Management",
    subtitle: "UI/UX, Productivity & Organizational Skills",
    icon: Palette,
    items: [
      "UI/UX Design",
      "Figma & Canva",
      "Responsive Interface Design",
      "Financial Administration & Budget Planning",
      "Financial Reporting",
      "Microsoft Office",
      "Google Workspace",
      "Journalistic Writing & Interviewing",
      "Event Documentation & Reporting",
    ],
  },
];


export default function Home() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [selectedExperience, setSelectedExperience] =
    useState<ExperienceItem | null>(null);
  const [imgAvailable, setImgAvailable] = useState(false);

  useEffect(() => {
    const img = new window.Image();
    img.src = "/images/profile.png";
    img.onload = () => setImgAvailable(true);
    img.onerror = () => setImgAvailable(false);
  }, []);

  return (
    <main className="min-h-screen w-full bg-[#040B1C] text-white relative overflow-x-hidden">
      {/* Subtle Background Radial Lighting & Minimalist Decorative Rings */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 22% 18%, rgba(29, 78, 216, 0.38) 0%, rgba(11, 30, 72, 0.22) 45%, rgba(4, 11, 28, 1) 85%)",
        }}
      />
      <div className="pointer-events-none absolute top-32 -left-28 w-72 h-72 rounded-full border border-blue-400/10" />
      <div className="pointer-events-none absolute top-36 -right-28 w-80 h-80 rounded-full border border-blue-400/10" />

     {/* =========================================================
          DEKORASI LATAR BELAKANG: PINK NEON (ATAS-TENGAH) + DUAL PINK & BIRU NEON (EXPERIENCE - BAWAH)
          (Memanjang penuh saat di-scroll, tetap di z-0)
      ========================================================= */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        {/* 1. Ambient Glow Neon (Atas: Pink-Magenta | Experience ke Bawah: Pink + Biru Neon) */}
        <div className="absolute top-[2%] left-[15%] w-[560px] h-[560px] rounded-full bg-[#ff1e8a]/28 blur-[135px] mix-blend-screen" />
        <div className="absolute top-[22%] -right-24 w-[540px] h-[540px] rounded-full bg-[#f43f5e]/24 blur-[140px] mix-blend-screen" />
        <div className="absolute top-[45%] -left-24 w-[560px] h-[560px] rounded-full bg-[#e879f9]/24 blur-[140px] mix-blend-screen" />

        {/* Area Experience -> Certifications -> Contact: Perpaduan Pink Neon & Biru Neon */}
        <div className="absolute top-[65%] -left-20 w-[560px] h-[560px] rounded-full bg-[#00d4ff]/28 blur-[140px] mix-blend-screen" />
        <div className="absolute top-[70%] right-[8%] w-[540px] h-[540px] rounded-full bg-[#ff2a85]/26 blur-[140px] mix-blend-screen" />
        <div className="absolute top-[86%] left-[15%] w-[560px] h-[560px] rounded-full bg-[#ff1e8a]/26 blur-[140px] mix-blend-screen" />
        <div className="absolute top-[90%] right-[12%] w-[560px] h-[560px] rounded-full bg-[#38bdf8]/30 blur-[140px] mix-blend-screen" />

        {/* 2. Pleretan / Light Streaks Neon Tajam */}
        {/* Streak Bagian Hero (Pink) */}
        <div className="absolute top-[6%] -left-24 w-[820px] h-[3px] -rotate-12 bg-gradient-to-r from-transparent via-[#ff4da6] to-transparent shadow-[0_0_22px_4px_rgba(255,42,133,0.85)]" />
        <div className="absolute top-[7%] -left-16 w-[640px] h-[1px] -rotate-12 bg-gradient-to-r from-transparent via-pink-200 to-transparent opacity-90" />

        {/* Streak Bagian Skills (Pink) */}
        <div className="absolute top-[28%] -right-24 w-[880px] h-[3px] -rotate-12 bg-gradient-to-r from-transparent via-[#f0abfc] to-transparent shadow-[0_0_24px_4px_rgba(232,121,249,0.8)]" />
        <div className="absolute top-[29%] -right-12 w-[680px] h-[1.5px] -rotate-12 bg-gradient-to-r from-transparent via-white to-transparent opacity-80" />

        {/* Streak Bagian Projects (Pink) */}
        <div className="absolute top-[52%] -left-20 w-[840px] h-[3px] rotate-12 bg-gradient-to-r from-transparent via-[#ff2a85] to-transparent shadow-[0_0_22px_4px_rgba(255,42,133,0.85)]" />

        {/* Streak Bagian Experience & Certifications (Pink Neon + Biru Neon) */}
        <div className="absolute top-[72%] -right-20 w-[860px] h-[3px] -rotate-12 bg-gradient-to-r from-transparent via-[#ff4da6] to-transparent shadow-[0_0_22px_4px_rgba(255,42,133,0.85)]" />
        <div className="absolute top-[76%] -left-20 w-[860px] h-[3px] rotate-12 bg-gradient-to-r from-transparent via-[#00d4ff] to-transparent shadow-[0_0_24px_4px_rgba(0,212,255,0.85)]" />
        <div className="absolute top-[76.5%] -left-12 w-[660px] h-[1px] rotate-12 bg-gradient-to-r from-transparent via-cyan-100 to-transparent opacity-90" />

        {/* Streak Bagian Contact (Biru Neon + Pink Neon) */}
        <div className="absolute top-[91%] -left-16 w-[780px] h-[3px] rotate-12 bg-gradient-to-r from-transparent via-[#e879f9] to-transparent shadow-[0_0_24px_4px_rgba(232,121,249,0.8)]" />
        <div className="absolute top-[94%] -right-16 w-[820px] h-[3px] -rotate-12 bg-gradient-to-r from-transparent via-[#38bdf8] to-transparent shadow-[0_0_24px_4px_rgba(56,189,248,0.85)]" />

        {/* 3. Bentuk Pentagon, Heksagon & Garis Geometri Neon Berpendar */}
        <svg
          className="absolute inset-0 w-full h-full opacity-90"
          viewBox="0 0 1440 3600"
          preserveAspectRatio="xMidYMin slice"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Gradasi Pink Neon */}
            <linearGradient
              id="neonPinkGrad"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#ff7ac3" stopOpacity="1" />
              <stop offset="50%" stopColor="#ff1e8a" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#c084fc" stopOpacity="0.35" />
            </linearGradient>

            {/* Gradasi Biru Neon */}
            <linearGradient
              id="neonBlueGrad"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#7dd3fc" stopOpacity="1" />
              <stop offset="50%" stopColor="#00d4ff" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.4" />
            </linearGradient>

            {/* Gradasi Dual Pink -> Biru Neon */}
            <linearGradient
              id="neonDualGrad"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#ff4da6" stopOpacity="0.95" />
              <stop offset="50%" stopColor="#a855f7" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#00d4ff" stopOpacity="0.95" />
            </linearGradient>

            <linearGradient
              id="softPinkLine"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="#ff4da6" stopOpacity="0" />
              <stop offset="50%" stopColor="#ff7ac3" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#c084fc" stopOpacity="0" />
            </linearGradient>

            <linearGradient
              id="softBlueLine"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="#00d4ff" stopOpacity="0" />
              <stop offset="50%" stopColor="#7dd3fc" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
            </linearGradient>

            {/* Filter Glow Pink */}
            <filter id="neonGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="4" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Filter Glow Biru */}
            <filter id="blueNeonGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="4.5" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* =======================================================
              AREA 1: HERO & ABOUT (Y: 0 - 800) — PINK NEON
          ======================================================= */}
          <polygon
            points="140,80 245,155 205,275 75,275 35,155"
            fill="rgba(255, 30, 138, 0.04)"
            stroke="url(#neonPinkGrad)"
            strokeWidth="2.2"
            filter="url(#neonGlow)"
          />
          <polygon
            points="140,105 220,163 188,255 92,255 60,163"
            fill="none"
            stroke="#ff85c8"
            strokeOpacity="0.55"
            strokeWidth="1"
          />

          <polygon
            points="1290,110 1355,148 1355,222 1290,260 1225,222 1225,148"
            fill="rgba(232, 121, 249, 0.03)"
            stroke="url(#neonPinkGrad)"
            strokeWidth="1.8"
            filter="url(#neonGlow)"
          />
          <polygon
            points="1195,235 1225,252 1225,288 1195,305 1165,288 1165,252"
            fill="none"
            stroke="#ff7ac3"
            strokeOpacity="0.65"
            strokeWidth="1.2"
          />

          <line
            x1="-20"
            y1="260"
            x2="480"
            y2="40"
            stroke="url(#neonPinkGrad)"
            strokeWidth="1.8"
            filter="url(#neonGlow)"
          />
          <polyline
            points="40,470 180,470 240,530 410,530"
            fill="none"
            stroke="url(#softPinkLine)"
            strokeWidth="1.4"
          />
          <circle cx="410" cy="530" r="3.5" fill="#ff7ac3" filter="url(#neonGlow)" />

          {/* =======================================================
              AREA 2: SKILLS (Y: 800 - 1550) — PINK NEON
          ======================================================= */}
          <polygon
            points="110,880 185,922 185,1008 110,1050 35,1008 35,922"
            fill="rgba(255, 30, 138, 0.03)"
            stroke="url(#neonPinkGrad)"
            strokeWidth="2"
            filter="url(#neonGlow)"
          />
          <polygon
            points="110,905 164,936 164,994 110,1025 56,994 56,936"
            fill="none"
            stroke="#ff85c8"
            strokeOpacity="0.45"
            strokeWidth="1"
          />

          <polygon
            points="1260,920 1390,1000 1345,1145 1190,1150 1140,1005"
            fill="rgba(232, 121, 249, 0.04)"
            stroke="url(#neonPinkGrad)"
            strokeWidth="2.2"
            filter="url(#neonGlow)"
          />

          <line
            x1="980"
            y1="1220"
            x2="1520"
            y2="960"
            stroke="url(#neonPinkGrad)"
            strokeWidth="1.8"
            filter="url(#neonGlow)"
          />
          <polyline
            points="1410,1320 1240,1320 1170,1390 960,1390"
            fill="none"
            stroke="url(#softPinkLine)"
            strokeWidth="1.4"
          />
          <circle cx="960" cy="1390" r="3.5" fill="#f0abfc" filter="url(#neonGlow)" />
          <polygon
            points="260,1340 310,1376 290,1434 230,1434 210,1376"
            fill="none"
            stroke="#ff7ac3"
            strokeOpacity="0.6"
            strokeWidth="1.4"
          />

          {/* =======================================================
              AREA 3: PROJECTS (Y: 1550 - 2350) — PINK NEON
          ======================================================= */}
          <polygon
            points="180,1720 275,1788 238,1898 122,1898 85,1788"
            fill="rgba(255, 30, 138, 0.04)"
            stroke="url(#neonPinkGrad)"
            strokeWidth="2.2"
            filter="url(#neonGlow)"
          />

          <polygon
            points="1310,1740 1385,1784 1385,1872 1310,1916 1235,1872 1235,1784"
            fill="rgba(232, 121, 249, 0.03)"
            stroke="url(#neonPinkGrad)"
            strokeWidth="2"
            filter="url(#neonGlow)"
          />
          <polygon
            points="1290,2040 1375,2100 1342,2198 1238,2198 1205,2100"
            fill="none"
            stroke="url(#neonPinkGrad)"
            strokeWidth="1.8"
            filter="url(#neonGlow)"
          />

          <line
            x1="-30"
            y1="2060"
            x2="450"
            y2="2280"
            stroke="url(#neonPinkGrad)"
            strokeWidth="1.6"
            filter="url(#neonGlow)"
          />
          <polyline
            points="80,2180 230,2180 290,2240 480,2240"
            fill="none"
            stroke="url(#softPinkLine)"
            strokeWidth="1.4"
          />
          <circle cx="480" cy="2240" r="3.5" fill="#ff7ac3" filter="url(#neonGlow)" />

          {/* =======================================================
              AREA 4: EXPERIENCE & CERTIFICATIONS (Y: 2350 - 3000)
              PERPADUAN PINK NEON + BIRU NEON
          ======================================================= */}
          {/* Heksagon Biru Neon Kiri */}
          <polygon
            points="135,2440 215,2486 215,2578 135,2624 55,2578 55,2486"
            fill="rgba(0, 212, 255, 0.05)"
            stroke="url(#neonBlueGrad)"
            strokeWidth="2.2"
            filter="url(#blueNeonGlow)"
          />
          {/* Heksagon Pendamping Pink Neon */}
          <polygon
            points="245,2580 285,2603 285,2649 245,2672 205,2649 205,2603"
            fill="none"
            stroke="#ff7ac3"
            strokeOpacity="0.75"
            strokeWidth="1.4"
            filter="url(#neonGlow)"
          />

          {/* Pentagon Besar Kanan (Gradasi Dual Pink & Biru Neon) */}
          <polygon
            points="1220,2560 1340,2640 1295,2780 1145,2780 1100,2640"
            fill="rgba(0, 212, 255, 0.04)"
            stroke="url(#neonDualGrad)"
            strokeWidth="2.4"
            filter="url(#blueNeonGlow)"
          />
          {/* Pentagon Dalam Biru Neon */}
          <polygon
            points="1220,2588 1312,2650 1277,2758 1163,2758 1128,2650"
            fill="none"
            stroke="#7dd3fc"
            strokeOpacity="0.55"
            strokeWidth="1"
          />

          {/* Garis Laser Biru Neon Kiri */}
          <line
            x1="-40"
            y1="2740"
            x2="460"
            y2="2960"
            stroke="url(#neonBlueGrad)"
            strokeWidth="2"
            filter="url(#blueNeonGlow)"
          />
          {/* Circuit Pink Neon Kanan */}
          <polyline
            points="1420,2860 1220,2860 1150,2930 940,2930"
            fill="none"
            stroke="url(#softPinkLine)"
            strokeWidth="1.6"
          />
          <circle cx="940" cy="2930" r="4" fill="#ff7ac3" filter="url(#neonGlow)" />

          {/* =======================================================
              AREA 5: CONTACT (Y: 3000 - 3600)
              PERPADUAN PINK NEON + BIRU NEON
          ======================================================= */}
          {/* Pentagon Pink Neon Kiri Bawah */}
          <polygon
            points="160,3180 250,3242 216,3345 104,3345 70,3242"
            fill="rgba(232, 121, 249, 0.04)"
            stroke="url(#neonPinkGrad)"
            strokeWidth="2.2"
            filter="url(#neonGlow)"
          />
          {/* Pentagon Kecil Biru Neon Pendamping Kiri */}
          <polygon
            points="275,3310 320,3342 302,3395 248,3395 230,3342"
            fill="rgba(0, 212, 255, 0.05)"
            stroke="url(#neonBlueGrad)"
            strokeWidth="1.6"
            filter="url(#blueNeonGlow)"
          />

          {/* Heksagon Double-Layer Biru Neon Kanan Bawah */}
          <polygon
            points="1290,3160 1370,3206 1370,3298 1290,3344 1210,3298 1210,3206"
            fill="rgba(0, 212, 255, 0.05)"
            stroke="url(#neonBlueGrad)"
            strokeWidth="2.2"
            filter="url(#blueNeonGlow)"
          />
          <polygon
            points="1290,3185 1348,3218 1348,3286 1290,3319 1232,3286 1232,3218"
            fill="none"
            stroke="#7dd3fc"
            strokeOpacity="0.6"
            strokeWidth="1.1"
          />

          {/* Garis Circuit Biru Neon Kiri Bawah */}
          <polyline
            points="30,3440 210,3440 275,3505 490,3505"
            fill="none"
            stroke="url(#softBlueLine)"
            strokeWidth="1.6"
          />
          <circle cx="490" cy="3505" r="4" fill="#00d4ff" filter="url(#blueNeonGlow)" />

          {/* Garis Laser Penutup Gradasi Pink-Biru Neon Kanan Bawah */}
          <line
            x1="1020"
            y1="3480"
            x2="1520"
            y2="3240"
            stroke="url(#neonDualGrad)"
            strokeWidth="2"
            filter="url(#blueNeonGlow)"
          />
        </svg>
      </div>

      {/* =========================================================
          0. TOP HEADER & HERO SECTION
      ========================================================= */}
      <section className="relative z-10 w-full px-6 sm:px-10 lg:px-16 pt-8 pb-12">
        <header className="flex items-center justify-between gap-4">
          {/* Navigation Menu */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-blue-100/80">
            <a href="#about" className="hover:text-white transition-colors">
              About
            </a>
            <a href="#skills" className="hover:text-white transition-colors">
              Skills
            </a>
            <a href="#projects" className="hover:text-white transition-colors">
              Projects
            </a>
            <a href="#experience" className="hover:text-white transition-colors">
              Experience
            </a>
            <a
              href="#certifications"
              className="hover:text-white transition-colors"
            >
              Certifications
            </a>
            <a href="#contact" className="hover:text-white transition-colors">
              Contact
            </a>
          </nav>

          {/* CTA Button: Gradasi Pink-Biru Neon Tipis */}
          <a
            href="#contact"
            className="ml-auto inline-flex items-center justify-center px-5 sm:px-7 py-2.5 rounded-full bg-gradient-to-r from-[#ff1e8a]/25 via-[#a855f7]/20 to-[#00d4ff]/25 backdrop-blur-md text-white font-semibold text-xs sm:text-sm border border-[#ff4da6]/50 shadow-[0_0_16px_rgba(255,30,138,0.35),0_0_16px_rgba(0,212,255,0.3)] hover:from-[#ff1e8a]/40 hover:to-[#00d4ff]/40 hover:border-[#7dd3fc]/80 hover:scale-105 hover:shadow-[0_0_24px_rgba(255,30,138,0.55),0_0_24px_rgba(0,212,255,0.5)] transition-all shrink-0"
          >
            Let&apos;s Connect
          </a>
        </header>

      {/* Hero Main Content */}
      <div className="mt-10 sm:mt-14 w-full grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-12 relative">
        <div className="pointer-events-none absolute -top-8 left-0 w-72 h-72 blue-lens-flare blur-3xl opacity-55" />

          {/* Left Column */}
          <div className="lg:col-span-7 relative z-10 flex flex-col items-center lg:items-start text-center lg:text-left">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-blue-300 mb-3">
              Information Systems Student
            </p>

            <h1 className="font-serifDisplay text-6xl sm:text-8xl xl:text-[108px] font-normal tracking-tight text-white leading-[0.95] drop-shadow-[0_4px_24px_rgba(59,130,246,0.3)]">
              Turning Ideas Into Meaningful Digital Solutions.
            </h1>

            <div className="mt-5 flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
              <span className="text-base sm:text-lg font-normal text-blue-200/80">
                by
              </span>
              <span className="px-4 py-1.5 rounded-md bg-[#2563EB] text-white font-bold text-sm sm:text-base tracking-wide shadow-md shadow-blue-600/40">
                Qoulan Sadida
              </span>
              <span className="w-8 h-8 rounded-md bg-white text-[#0B1E48] flex items-center justify-center shadow">
                <User className="w-4 h-4 stroke-[2.5]" />
              </span>
            </div>

            <p className="mt-5 text-base sm:text-lg font-semibold text-blue-100 tracking-tight">
              Analyzing Systems, Exploring Data, Building Solutions
            </p>

            <p className="mt-2.5 max-w-lg text-sm sm:text-[15px] text-blue-100/80 leading-relaxed font-normal">
              I am an Information Systems student interested in system analysis, data analytics, and digital product development. I enjoy understanding problems, exploring data, and transforming ideas into practical technology-driven solutions through thoughtful design and collaboration.
            </p>

            <div className="mt-6 flex items-center gap-2">
              <div className="w-16 h-1.5 rounded-full bg-blue-500/35 border border-blue-400/40 overflow-hidden">
                <div className="w-9 h-full bg-blue-400 rounded-full" />
              </div>
              <div className="w-24 h-[1px] bg-blue-400/30" />
            </div>

            {/* Action Buttons */}
            <div className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <a
                href={personalInfo.cvPath}
                download="CV-Qoulan-Sadida.pdf"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-blue-600 border border-blue-300/30 text-xs sm:text-sm font-semibold text-white transition-all"
              >
                <Download className="w-4 h-4 text-blue-300" />
                <span>Download CV</span>
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-white/5 hover:bg-blue-600 border border-blue-300/20 text-blue-200 hover:text-white transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-white/5 hover:bg-blue-600 border border-blue-300/20 text-blue-200 hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="p-2.5 rounded-full bg-white/5 hover:bg-blue-600 border border-blue-300/20 text-blue-200 hover:text-white transition-colors"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Profile Photo */}
          <div className="lg:col-span-5 flex justify-center relative">
            <div className="relative w-72 h-80 sm:w-[360px] sm:h-[400px] lg:w-[420px] lg:h-[460px] flex items-end justify-center">
              <div className="neon-photo-glow absolute inset-x-4 top-6 bottom-10 rounded-full pointer-events-none" />

              {imgAvailable ? (
                <img
                  src="/images/profile.png"
                  alt="Qoulan Sadida"
                  style={{
                    WebkitMaskImage:
                      "linear-gradient(to bottom, black 72%, transparent 100%)",
                    maskImage:
                      "linear-gradient(to bottom, black 72%, transparent 100%)",
                  }}
                  className="relative z-10 w-full h-full object-contain object-bottom drop-shadow-[0_14px_32px_rgba(37,99,235,0.4)]"
                />
              ) : (
                <div className="relative z-10 w-64 h-72 rounded-t-full bg-gradient-to-b from-blue-900/50 to-transparent border-t border-x border-blue-400/30 flex flex-col items-center justify-center p-5 text-center">
                  <div className="w-16 h-16 rounded-full bg-blue-500/20 border border-blue-300/40 flex items-center justify-center mb-3">
                    <User className="w-8 h-8 text-blue-300" />
                  </div>
                  <p className="text-sm font-bold text-white">Qoulan Sadida</p>
                  <p className="text-[11px] text-blue-200/80 mt-1">
                    Simpan foto PNG di{" "}
                    <code className="text-blue-300">
                      public/images/profile.png
                    </code>
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          1. SECTION: ABOUT ME
      ========================================================= */}
      <section
        id="about"
        className="relative z-10 w-full px-6 sm:px-10 lg:px-16 py-10"
      >
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 sm:w-20 h-[1px] bg-blue-300/50" />
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <span>About Me</span>
            <span className="w-2.5 h-2.5 rounded-full bg-white inline-block shadow-[0_0_10px_#fff]" />
          </h2>
        </div>

        <div className="neon-glass-card rounded-[28px] p-7 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-[#ff1e8a]/20 to-[#00d4ff]/20 border border-[#ff7ac3]/35 text-blue-200 text-xs font-semibold">
                <GraduationCap className="w-4 h-4 text-[#ff7ac3]" />
                <span>Profile, Education &amp; Focus</span>
              </div>
              <h3 className="font-serifDisplay text-2xl sm:text-4xl text-white leading-snug">
                Transforming Data &amp; Technology Into Meaningful Solutions
              </h3>
              <p className="text-sm sm:text-base text-blue-100/85 leading-relaxed">
                {personalInfo.aboutDescription}
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {personalInfo.details.map((item) => (
                <div
                  key={item.label}
                  className="p-4 rounded-2xl bg-[#050E24]/75 border border-blue-400/25 hover:border-[#7dd3fc]/50 transition-colors"
                >
                  <p className="text-[11px] font-bold uppercase tracking-wider text-blue-300">
                    {item.label}
                  </p>
                  <p className="mt-1.5 text-xs sm:text-sm font-semibold text-white leading-snug">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          2. SECTION: SKILLS
      ========================================================= */}
      <section
        id="skills"
        className="relative z-10 w-full px-6 sm:px-10 lg:px-16 py-10"
      >
        <div className="flex items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-4">
            <div className="w-12 sm:w-20 h-[1px] bg-blue-300/50" />
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
              <span>Skills &amp; Capabilities</span>
              <span className="w-2.5 h-2.5 rounded-full bg-white inline-block shadow-[0_0_10px_#fff]" />
            </h2>
          </div>
          <span className="hidden sm:inline-block text-xs text-blue-300/80 font-medium">
            Technical Stack &amp; Core Competencies
          </span>
        </div>

        {/* Layout 2 Kolom: Kiri Foto Cutout, Kanan Grid 2x2 Kartu Skills */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* KOLOM KIRI: Foto Cutout Menyatu dengan Background */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 flex justify-center">
            <div className="relative w-full max-w-[340px] flex justify-center items-end">
              {/* Efek Glow Gradasi Pink-Biru Neon di Belakang Foto */}
              <div className="neon-photo-glow absolute inset-x-4 top-6 bottom-10 rounded-full pointer-events-none" />

              {/* Foto dengan Efek Fade-Out Halus di Bagian Bawah */}
              <img
                src="/images/skills-photo.png"
                alt="Skills & Capabilities Portrait"
                className="relative z-10 w-full h-auto object-contain [mask-image:linear-gradient(to_bottom,black_75%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_75%,transparent_100%)]"
              />
            </div>
          </div>

          {/* KOLOM KANAN: Grid 2x2 Kartu Skills */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-5">
            {skillCategories.map((cat) => {
              const Icon = cat.icon;
              return (
                <div
                  key={cat.title}
                  className="neon-glass-card rounded-3xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#ff1e8a]/20 to-[#00d4ff]/20 border border-[#ff7ac3]/35 flex items-center justify-center text-blue-200 shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-serifDisplay text-lg sm:text-xl text-white leading-tight">
                          {cat.title}
                        </h3>
                        <p className="text-[11px] text-blue-300/80">
                          {cat.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {cat.items.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1.5 rounded-xl bg-[#050E24]/75 border border-blue-400/25 text-xs text-blue-100/90 hover:border-[#ff7ac3]/60 hover:bg-[#ff1e8a]/15 transition-colors"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================
          3. SECTION: PROJECTS (FIRA, SIDDR, NARVION)
      ========================================================= */}
      <section
        id="projects"
        className="relative z-10 w-full px-6 sm:px-10 lg:px-16 py-10"
      >
        <div className="flex items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-4">
            <div className="w-12 sm:w-20 h-[1px] bg-blue-300/50" />
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
              <span>Projects</span>
              <span className="w-2.5 h-2.5 rounded-full bg-white inline-block shadow-[0_0_10px_#fff]" />
            </h2>
          </div>
          <span className="hidden sm:inline-block text-xs text-blue-300/80 font-medium">
            Featured Works — FIRA, SIDDR &amp; NARVION
          </span>
        </div>

        {/* Layout 2 Kolom Utama: Kiri Kotak Projects Container, Kanan Foto Cutout di Luar Kotak */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* KOLOM KIRI: Kotak Besar Pembungkus Kartu Projects & Core Stack */}
          <div className="lg:col-span-8 neon-glass-card relative rounded-[28px] p-6 sm:p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {projects.map((project) => (
                <div
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  className="cursor-pointer group rounded-2xl overflow-hidden bg-gradient-to-br from-[#ff1e8a]/[0.08] via-[#09193D]/85 to-[#00d4ff]/[0.09] border border-[#ff7ac3]/25 hover:border-[#7dd3fc]/60 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(255,30,138,0.18),0_12px_32px_rgba(0,212,255,0.18)] transition-all duration-300 flex flex-col justify-between"
                >
                  {/* Thumbnail Preview */}
                  <div className="relative h-44 w-full bg-[#050E24] overflow-hidden border-b border-blue-400/20">
                    <img
                      src={project.thumbnail}
                      alt={project.title}
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).style.display =
                          "none";
                      }}
                      className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#09193D] via-[#09193D]/20 to-transparent" />

                    <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#040B1C]/85 border border-[#ff7ac3]/35 text-[11px] font-semibold text-blue-200 backdrop-blur-sm">
                      {project.category}
                    </span>

                    <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/10 group-hover:bg-white text-white group-hover:text-[#040B1C] flex items-center justify-center transition-colors">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-serifDisplay text-xl sm:text-2xl font-medium text-white leading-snug group-hover:text-blue-200 transition-colors">
                        {project.title}
                      </h3>

                      <p className="mt-2 text-xs text-blue-200/90 font-medium">
                        Role: {project.myRole}
                      </p>

                      <p className="mt-2.5 text-xs sm:text-sm text-blue-100/75 line-clamp-3 leading-relaxed">
                        {project.shortDescription}
                      </p>
                    </div>

                    {/* Footer Tools & Action */}
                    <div className="mt-5 pt-4 border-t border-blue-400/20 space-y-3">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tools.map((tool) => (
                          <span
                            key={tool}
                            className="px-2.5 py-0.5 rounded-md bg-gradient-to-r from-[#ff1e8a]/15 to-[#00d4ff]/15 border border-[#ff7ac3]/25 text-[10px] font-medium text-blue-100"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between pt-1">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-white group-hover:text-blue-300 transition-colors">
                          <span>View Project Details</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Tools Dock Bar */}
            <div className="mt-8 rounded-2xl bg-gradient-to-r from-[#ff1e8a]/[0.07] via-[#06122E]/85 to-[#00d4ff]/[0.08] border border-[#ff7ac3]/25 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <div className="w-20 sm:w-28 h-[2px] bg-white relative">
                  <span className="absolute right-0 -top-[4px] w-2.5 h-2.5 border-t-2 border-r-2 border-white rotate-45" />
                </div>
                <span className="text-xs font-semibold text-blue-200 ml-2">
                  Core Stack
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                {toolDock.map((tool) => {
                  const Icon = tool.icon;
                  return (
                    <div
                      key={tool.name}
                      title={tool.name}
                      className="w-10 h-10 rounded-full bg-[#102A63]/80 hover:bg-gradient-to-r hover:from-[#ff1e8a]/60 hover:to-[#00d4ff]/60 border border-blue-300/30 hover:border-[#7dd3fc]/70 flex items-center justify-center text-white shadow-inner transition-all hover:scale-110"
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="pointer-events-none absolute -bottom-3 left-1/2 -translate-x-1/2 w-28 h-6 blue-lens-flare blur-md opacity-70" />
          </div>

          {/* KOLOM KANAN: Foto Cutout di Luar Kotak, Menyatu dengan Background */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 flex justify-center order-first lg:order-last">
            <div className="relative w-full max-w-[340px] flex justify-center items-end">
          {/* Efek Glow Gradasi Pink-Biru Neon di Belakang Foto */}
          <div className="neon-photo-glow absolute inset-x-4 top-6 bottom-10 rounded-full pointer-events-none" />

              {/* Foto dengan Efek Fade-Out Halus di Bagian Bawah */}
              <img
                src="/images/projects-photo.png"
                alt="Projects Portrait"
                className="relative z-10 w-full h-auto object-contain [mask-image:linear-gradient(to_bottom,black_75%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_75%,transparent_100%)]"
              />
            </div>
          </div>
        </div>
      </section>

     {/* =========================================================
          4. SECTION: EXPERIENCE & ORGANIZATIONAL ACTIVITIES
      ========================================================= */}
      <section
        id="experience"
        className="relative z-10 w-full px-6 sm:px-10 lg:px-16 py-10"
      >
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 sm:w-20 h-[1px] bg-blue-300/50" />
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <span>Experience &amp; Organization</span>
            <span className="w-2.5 h-2.5 rounded-full bg-white inline-block shadow-[0_0_10px_#fff]" />
          </h2>
        </div>

        {/* Layout 2 Kolom: Kiri Foto, Kanan Daftar Kartu Experience */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* KOLOM KIRI: Foto Cutout Menyatu dengan Background */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 flex justify-center">
            <div className="relative w-full max-w-[340px] flex justify-center items-end">
          {/* Efek Glow Gradasi Pink-Biru Neon di Belakang Foto */}
          <div className="neon-photo-glow absolute inset-x-4 top-6 bottom-10 rounded-full pointer-events-none" />

              {/* Foto dengan Efek Fade-Out Halus di Bagian Bawah */}
              <img
                src="/images/experience-photo.png"
                alt="Experience & Organization Portrait"
                className="relative z-10 w-full h-auto object-contain [mask-image:linear-gradient(to_bottom,black_75%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_75%,transparent_100%)]"
              />
            </div>
          </div>

          {/* KOLOM KANAN: Daftar Kartu Experience */}
          <div className="lg:col-span-8 flex flex-col gap-5">
            {experiences.map((exp) => {
              const hasCert = Boolean(exp.certificateUrl);

              return (
                <div
                  key={exp.id}
                  onClick={() => setSelectedExperience(exp)}
                  className="neon-glass-card relative overflow-hidden cursor-pointer group rounded-3xl p-6 sm:p-7 hover:-translate-y-0.5 flex flex-col justify-between"
                >
                  {/* LAPISAN 1 & 2: Foto Latar + Gradasi Pink-Biru Gelap */}
                  {exp.bgImage && (
                    <>
                      <img
                        src={exp.bgImage}
                        alt=""
                        className="absolute inset-0 w-full h-full object-cover object-center opacity-40 group-hover:scale-105 transition-transform duration-500 pointer-events-none"
                      />
                      {/* Gradasi: Kiri pekat dengan semburat pink -> Kanan lebih transparan dengan semburat biru */}
                      <div className="absolute inset-0 bg-gradient-to-r from-[#140d2e]/95 via-[#091B42]/85 to-[#071a3d]/55 pointer-events-none" />
                    </>
                  )}

                  {/* KONTEN UTAMA KARTU (z-10 agar selalu di atas foto & gradasi) */}
                  <div className="relative z-10">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="px-3 py-1 rounded-full bg-gradient-to-r from-[#ff1e8a]/25 to-[#00d4ff]/25 backdrop-blur-sm border border-[#ff7ac3]/35 text-[11px] font-semibold text-blue-100">
                        {exp.type}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs text-blue-200 drop-shadow">
                        <Calendar className="w-3.5 h-3.5 text-[#7dd3fc]" />
                        {exp.period}
                      </span>
                    </div>

                    <h3 className="mt-3 font-serifDisplay text-xl sm:text-2xl text-white group-hover:text-blue-200 transition-colors">
                      {exp.role}
                    </h3>
                    <p className="mt-1 flex items-center gap-2 text-xs sm:text-sm font-medium text-blue-200">
                      <Briefcase className="w-3.5 h-3.5 text-[#ff7ac3] shrink-0" />
                      <span>{exp.organization}</span>
                    </p>

                    {/* Responsibilities */}
                    <ul className="mt-4 space-y-2">
                      {exp.responsibilities.map((resp, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-xs sm:text-sm text-blue-100/90 leading-relaxed"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#7dd3fc] shrink-0 mt-0.5" />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="relative z-10 mt-5 pt-4 border-t border-[#ff7ac3]/20 flex flex-wrap items-center justify-between gap-3 text-xs text-blue-200/90">
                    <span className="flex-1 min-w-[180px]">
                      <strong className="text-white">Highlight:</strong>{" "}
                      {exp.highlights}
                    </span>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      {hasCert && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/20 backdrop-blur-sm border border-emerald-400/35 text-[11px] font-semibold text-emerald-200">
                          <Award className="w-3.5 h-3.5 text-emerald-300" />
                          <span>Certificate</span>
                        </span>
                      )}

                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-[#ff1e8a]/25 to-[#00d4ff]/25 backdrop-blur-sm group-hover:from-[#ff1e8a]/45 group-hover:to-[#00d4ff]/45 border border-[#ff7ac3]/40 text-[11px] font-semibold text-white transition-all">
                        <span>View Details</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================
          5. SECTION: CERTIFICATIONS
      ========================================================= */}
      <section
        id="certifications"
        className="relative z-10 w-full px-6 sm:px-10 lg:px-16 py-10"
      >
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 sm:w-20 h-[1px] bg-blue-300/50" />
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <span>Certifications</span>
            <span className="w-2.5 h-2.5 rounded-full bg-white inline-block shadow-[0_0_10px_#fff]" />
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {certifications.map((cert) => (
            <div
              key={cert.id}
              className={`rounded-3xl p-6 flex flex-col justify-between transition-all duration-300 ${
                cert.isPlaceholder
                  ? "bg-gradient-to-br from-[#ff1e8a]/[0.04] via-[#06122E]/65 to-[#00d4ff]/[0.05] border border-dashed border-[#ff7ac3]/30 backdrop-blur-md"
                  : "neon-glass-card"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#ff1e8a]/20 to-[#00d4ff]/20 border border-[#ff7ac3]/35 flex items-center justify-center text-blue-200">
                    <Award className="w-5 h-5 text-[#7dd3fc]" />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-gradient-to-r from-[#ff1e8a]/20 to-[#00d4ff]/20 border border-[#ff7ac3]/30 text-[11px] font-semibold text-blue-100">
                    {cert.isPlaceholder ? "Upcoming Slot" : "Verified"}
                  </span>
                </div>

                <p className="mt-4 text-xs font-bold uppercase tracking-wider text-blue-300">
                  {cert.issuer}
                </p>
                <h3 className="mt-1 font-serifDisplay text-lg sm:text-xl text-white leading-snug">
                  {cert.title}
                </h3>

                <div className="mt-4 space-y-1 text-xs text-blue-100/80">
                  <p>
                    <strong className="text-white">Issued:</strong>{" "}
                    {cert.issuedDate}
                  </p>
                  <p>
                    <strong className="text-white">Valid Until:</strong>{" "}
                    {cert.validUntil}
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#ff7ac3]/20">
                {!cert.isPlaceholder ? (
                  <a
                    href={cert.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-[#ff1e8a]/30 via-[#a855f7]/25 to-[#00d4ff]/30 hover:from-[#ff1e8a]/50 hover:to-[#00d4ff]/50 border border-[#ff7ac3]/50 hover:border-[#7dd3fc]/80 text-xs sm:text-sm font-semibold text-white shadow-[0_0_14px_rgba(255,30,138,0.25),0_0_14px_rgba(0,212,255,0.2)] transition-all"
                  >
                    <span>View Certificate</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <span className="block w-full text-center px-4 py-2 rounded-full bg-white/5 border border-white/10 text-blue-300/70 text-xs">
                    Placeholder Slot
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

     {/* =========================================================
          6. SECTION: CONTACT
      ========================================================= */}
      <section
        id="contact"
        className="relative z-10 w-full px-6 sm:px-10 lg:px-16 pt-8 pb-12"
      >
        <div className="neon-glass-card relative overflow-hidden rounded-[28px] px-8 pt-8 pb-0 sm:px-10 sm:pt-10 lg:py-0">
          {/* Glow dekoratif pink-biru latar belakang kartu */}
          <div className="pointer-events-none absolute -top-24 left-1/4 w-72 h-72 bg-[#ff1e8a]/15 blur-3xl rounded-full" />
          <div className="pointer-events-none absolute -top-24 right-1/4 w-80 h-80 bg-[#00d4ff]/15 blur-3xl rounded-full" />

          {/* Pembungkus max-w-4xl mx-auto agar teks & foto sama-sama berkumpul di tengah */}
          <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* KOLOM KIRI: Teks & Tombol Kontak Rata Tengah */}
            <div className="lg:col-span-7 text-center lg:py-10">
              <span className="inline-block px-3.5 py-1 rounded-full bg-gradient-to-r from-[#ff1e8a]/20 to-[#00d4ff]/20 border border-[#ff7ac3]/35 text-xs font-semibold text-blue-100">
                Get In Touch
              </span>

              <h2 className="mt-3 font-serifDisplay text-3xl sm:text-5xl text-white">
                Let&apos;s Connect!
              </h2>

              <p className="mt-3 max-w-md mx-auto text-xs sm:text-sm text-blue-100/80 leading-relaxed">
                I&apos;m always open to new opportunities, collaborations, and
                meaningful conversations about technology, data analytics, and
                digital innovation.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#ff1e8a]/30 via-[#a855f7]/25 to-[#00d4ff]/30 hover:from-[#ff1e8a]/50 hover:to-[#00d4ff]/50 border border-[#ff7ac3]/55 hover:border-[#7dd3fc]/80 text-white font-semibold text-xs sm:text-sm shadow-[0_0_18px_rgba(255,30,138,0.3),0_0_18px_rgba(0,212,255,0.25)] transition-all"
                >
                  <Send className="w-4 h-4 text-[#ff7ac3]" />
                  <span>{personalInfo.email}</span>
                </a>

                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/10 hover:bg-[#00d4ff]/20 border border-blue-300/30 hover:border-[#7dd3fc]/60 text-white font-semibold text-xs sm:text-sm transition-all"
                >
                  <Linkedin className="w-4 h-4 text-[#7dd3fc]" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/10 hover:bg-[#ff1e8a]/20 border border-blue-300/30 hover:border-[#ff7ac3]/60 text-white font-semibold text-xs sm:text-sm transition-all"
                >
                  <Github className="w-4 h-4 text-[#ff7ac3]" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

            {/* KOLOM KANAN: Foto Cutout di Dalam Kartu */}
            <div className="lg:col-span-5 flex justify-center self-end">
              <div className="relative w-full max-w-[270px] sm:max-w-[300px] flex justify-center items-end">
            {/* Efek Glow Gradasi Pink-Biru Neon di Belakang Foto */}
            <div className="neon-photo-glow absolute inset-x-4 top-6 bottom-4 rounded-full pointer-events-none" />
                {/* Foto Cutout dengan Fade-Out Halus di Bagian Bawah */}
                <img
                  src="/images/contact-photo.png"
                  alt="Let's Connect Portrait"
                  className="relative z-10 w-full h-auto object-contain [mask-image:linear-gradient(to_bottom,black_82%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_82%,transparent_100%)]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          FOOTER & NEON BOTTOM LINE
      ========================================================= */}
      <footer className="relative z-10 pt-4 pb-0">
        <div className="w-full px-6 sm:px-10 lg:px-16 pb-5 flex flex-col sm:flex-row items-center justify-between text-xs text-blue-200/70 gap-2">
          <span>{personalInfo.name} — Information Systems Student</span>
          <span>&copy; {new Date().getFullYear()} All rights reserved.</span>
        </div>

        <div className="w-full neon-footer-bar" />
      </footer>

      {/* =========================================================
          MODAL 1: PROJECT DETAIL MODAL (FIRA, SIDDR, NARVION)
      ========================================================= */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#020612]/80 backdrop-blur-md"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="neon-glass-card relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl p-6 sm:p-8 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close modal"
              className="absolute top-5 right-5 z-10 p-2 rounded-full bg-[#040B1C]/80 hover:bg-[#ff1e8a]/40 text-white border border-[#ff7ac3]/35 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <span className="px-3 py-1 rounded-full bg-gradient-to-r from-[#ff1e8a]/25 to-[#00d4ff]/25 border border-[#ff7ac3]/35 text-xs font-semibold text-blue-100">
              {selectedProject.category}
            </span>

            <h3 className="mt-3 font-serifDisplay text-2xl sm:text-3xl text-white">
              {selectedProject.title}
            </h3>

            {selectedProject.thumbnail && (
              <div className="mt-4 relative h-48 sm:h-56 w-full rounded-2xl overflow-hidden bg-[#050E24] border border-blue-400/25">
                <img
                  src={selectedProject.thumbnail}
                  alt={selectedProject.title}
                  onError={(e) => {
                    (
                      e.currentTarget as HTMLImageElement
                    ).parentElement!.style.display = "none";
                  }}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="mt-5 space-y-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-blue-300 mb-1.5">
                  Overview
                </p>
                <p className="text-sm text-blue-100/85 leading-relaxed">
                  {selectedProject.overview}
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#050E24]/75 border border-blue-400/25">
                <p className="text-[11px] font-bold uppercase tracking-wider text-blue-300">
                  My Role
                </p>
                <p className="mt-1 text-sm font-semibold text-white">
                  {selectedProject.myRole}
                </p>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-blue-300 mb-2 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-[#ff7ac3]" />
                  <span>Key Features &amp; Deliverables</span>
                </p>
                <ul className="space-y-2">
                  {selectedProject.features.map((feat, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-xs sm:text-sm text-blue-100/85"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#7dd3fc] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-blue-300 mb-2 flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5 text-[#7dd3fc]" />
                  <span>Technologies &amp; Tools</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-3 py-1 rounded-full bg-gradient-to-r from-[#ff1e8a]/15 to-[#00d4ff]/15 border border-[#ff7ac3]/30 text-xs text-blue-100"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              {selectedProject.projectUrl && (
                <div className="pt-4 border-t border-[#ff7ac3]/20">
                  <a
                    href={selectedProject.projectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#ff1e8a]/30 via-[#a855f7]/25 to-[#00d4ff]/30 hover:from-[#ff1e8a]/50 hover:to-[#00d4ff]/50 border border-[#ff7ac3]/50 hover:border-[#7dd3fc]/80 text-xs sm:text-sm font-semibold text-white transition-all"
                  >
                    <Globe className="w-4 h-4" />
                    <span>Visit Project</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* =========================================================
          MODAL 2: EXPERIENCE, PROJECTS/E-ZINE IN ORG, VISUAL DOCS & CERTIFICATE
      ========================================================= */}
      {selectedExperience && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#020612]/80 backdrop-blur-md"
          onClick={() => setSelectedExperience(null)}
        >
          <div
            className="neon-glass-card relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl p-6 sm:p-8 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedExperience(null)}
              aria-label="Close modal"
              className="absolute top-5 right-5 z-10 p-2 rounded-full bg-[#040B1C]/80 hover:bg-[#ff1e8a]/40 text-white border border-[#ff7ac3]/35 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex flex-wrap items-center gap-2 pr-10">
              <span className="px-3 py-1 rounded-full bg-gradient-to-r from-[#ff1e8a]/30 to-[#00d4ff]/30 border border-[#ff7ac3]/40 text-xs font-semibold text-white">
                {selectedExperience.type}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-blue-300/30 text-xs text-blue-200">
                <Calendar className="w-3.5 h-3.5 text-[#7dd3fc]" />
                {selectedExperience.period}
              </span>
            </div>

            <h3 className="mt-3 font-serifDisplay text-2xl sm:text-3xl text-white">
              {selectedExperience.role}
            </h3>
            <p className="mt-1 text-sm font-medium text-blue-200">
              {selectedExperience.organization}
            </p>

            {/* Responsibilities */}
            <div className="mt-5">
              <p className="text-xs font-bold uppercase tracking-wider text-blue-300 mb-2.5">
                Key Responsibilities &amp; Contributions
              </p>
              <ul className="space-y-2">
                {selectedExperience.responsibilities.map((resp, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-xs sm:text-sm text-blue-100/85 leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#7dd3fc] shrink-0 mt-0.5" />
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Projects & Publications During Role */}
            {selectedExperience.projectsInRole &&
              selectedExperience.projectsInRole.length > 0 && (
                <div className="mt-6 pt-5 border-t border-[#ff7ac3]/20">
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-300 mb-3 flex items-center gap-1.5">
                    <FolderKanban className="w-3.5 h-3.5 text-[#ff7ac3]" />
                    <span>Projects &amp; Publications in This Role</span>
                  </p>
                  <div className="space-y-3">
                    {selectedExperience.projectsInRole.map((proj, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-2xl bg-[#050E24]/75 border border-blue-400/25 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="text-sm font-bold text-white">
                              {proj.title}
                            </p>
                            {proj.roleOrOutput && (
                              <span className="px-2.5 py-0.5 rounded-full bg-gradient-to-r from-[#ff1e8a]/20 to-[#00d4ff]/20 border border-[#ff7ac3]/30 text-[10px] font-semibold text-blue-100">
                                {proj.roleOrOutput}
                              </span>
                            )}
                          </div>
                          <p className="text-xs sm:text-sm text-blue-100/80 leading-relaxed">
                            {proj.description}
                          </p>
                        </div>

                        {proj.url && (
                          <a
                            href={proj.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-[#ff1e8a]/30 to-[#00d4ff]/30 hover:from-[#ff1e8a]/50 hover:to-[#00d4ff]/50 border border-[#ff7ac3]/45 text-xs font-semibold text-white transition-all shrink-0"
                          >
                            <span>{proj.linkLabel || "Open Publication"}</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

            {/* Visual Documentation Section */}
            {selectedExperience.visualDocs &&
              selectedExperience.visualDocs.length > 0 && (
                <div className="mt-6 pt-5 border-t border-[#ff7ac3]/20">
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-300 mb-3 flex items-center gap-1.5">
                    <ImageIcon className="w-3.5 h-3.5 text-[#7dd3fc]" />
                    <span>Visual Documentation &amp; Design Works</span>
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {selectedExperience.visualDocs.map((doc, idx) => {
                      const cardContent = (
                        <>
                          <div className="relative h-44 w-full bg-[#040B1C] flex items-center justify-center overflow-hidden">
                            <img
                              src={doc.imageUrl}
                              alt={doc.title}
                              onError={(e) => {
                                (
                                  e.currentTarget as HTMLImageElement
                                ).style.display = "none";
                              }}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                            {doc.url && (
                              <span className="absolute top-3 right-3 inline-flex items-center justify-center p-2 rounded-full bg-[#040B1C]/80 backdrop-blur-sm text-blue-200 border border-[#ff7ac3]/35 group-hover:border-[#7dd3fc]/70 group-hover:text-white transition-colors">
                                <ExternalLink className="w-3.5 h-3.5" />
                              </span>
                            )}
                          </div>
                          <div className="p-3.5 border-t border-blue-400/15">
                            <p className="text-xs font-bold text-white group-hover:text-blue-300 transition-colors">
                              {doc.title}
                            </p>
                            {doc.caption && (
                              <p className="mt-1 text-[11px] text-blue-200/80 leading-relaxed">
                                {doc.caption}
                              </p>
                            )}
                          </div>
                        </>
                      );

                      return doc.url ? (
                        <a
                          key={idx}
                          href={doc.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group rounded-2xl overflow-hidden bg-[#050E24]/85 border border-blue-400/30 hover:border-[#7dd3fc]/70 transition-all duration-200 flex flex-col cursor-pointer"
                        >
                          {cardContent}
                        </a>
                      ) : (
                        <div
                          key={idx}
                          className="rounded-2xl overflow-hidden bg-[#050E24]/85 border border-blue-400/30 flex flex-col"
                        >
                          {cardContent}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

            {/* Proof of Participation / Committee Certificate */}
            {selectedExperience.certificateUrl && (
              <div className="mt-6 pt-5 border-t border-[#ff7ac3]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-[#050E24]/75 border border-blue-400/25 p-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#ff1e8a]/20 to-[#00d4ff]/20 border border-[#ff7ac3]/35 flex items-center justify-center text-blue-200 shrink-0">
                    <Award className="w-5 h-5 text-[#7dd3fc]" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-blue-300">
                      Certificate of Participation
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-white mt-0.5">
                      {selectedExperience.certificateTitle ||
                        `Certificate — ${selectedExperience.organization}`}
                    </p>
                  </div>
                </div>

                <a
                  href={selectedExperience.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-[#ff1e8a]/30 to-[#00d4ff]/30 hover:from-[#ff1e8a]/50 hover:to-[#00d4ff]/50 border border-[#ff7ac3]/50 text-xs font-semibold text-white transition-all shrink-0"
                >
                  <span>View Certificate</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}

            <div className="mt-5 p-4 rounded-2xl bg-gradient-to-r from-[#ff1e8a]/15 to-[#00d4ff]/15 border border-[#ff7ac3]/30 text-xs sm:text-sm text-blue-100">
              <strong className="text-white">Highlight:</strong>{" "}
              {selectedExperience.highlights}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}