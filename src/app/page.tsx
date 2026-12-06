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
    title: "Development",
    subtitle: "Web & Application Engineering",
    icon: Code2,
    items: [
      "Frontend Development (React / Next.js)",
      "Backend Development",
      "HTML, CSS & Tailwind CSS",
      "JavaScript / TypeScript",
      "REST API Integration",
      "Git & GitHub Version Control",
    ],
  },
  {
    title: "Data & Database",
    subtitle: "Analytics, Modeling & Storage",
    icon: Database,
    items: [
      "Data Analytics & Visualization",
      "SQL & Relational Database",
      "Python (Pandas, NumPy, Scikit-Learn)",
      "Naïve Bayes Classification",
      "Artificial Neural Network (ANN)",
      "Predictive & Sentiment Analytics",
    ],
  },
  {
    title: "Design",
    subtitle: "Product Interface & Visual Identity",
    icon: Palette,
    items: [
      "UI/UX Design & Wireframing",
      "Interactive Prototyping (Figma)",
      "Design Systems & User Flows",
      "Visual Branding & Canva",
      "Responsive Web Layout",
    ],
  },
  {
    title: "Analytical Skills",
    subtitle: "Systems, Business & Operations",
    icon: BarChart3,
    items: [
      "System Analysis & Requirements",
      "Business Process Analysis",
      "UML & DFD System Modeling",
      "Financial & Budget Management",
      "Problem Solving & Documentation",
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
          0. TOP HEADER & HERO SECTION
      ========================================================= */}
      <section className="relative z-10 w-full px-6 sm:px-10 lg:px-16 pt-8 pb-12">
        <header className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-400 to-blue-700 flex items-center justify-center font-extrabold text-white shadow-lg shadow-blue-500/30 shrink-0">
              QS
            </div>
            <div>
              <p className="font-bold text-base sm:text-lg leading-none tracking-tight">
                Qoulan Sadida
              </p>
              <p className="text-[11px] text-blue-300/80 mt-0.5">
                Information Systems
              </p>
            </div>
          </div>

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

          {/* CTA Button */}
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-5 sm:px-7 py-2.5 rounded-full bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#3B82F6] text-white font-semibold text-xs sm:text-sm shadow-[0_0_24px_rgba(59,130,246,0.6)] border border-blue-300/40 hover:scale-105 hover:shadow-[0_0_32px_rgba(59,130,246,0.85)] transition-all shrink-0"
          >
            Let&apos;s Connect
          </a>
        </header>

        {/* Hero Main Content */}
        <div className="mt-12 sm:mt-16 max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-8 relative">
          <div className="pointer-events-none absolute -top-8 left-0 w-72 h-72 blue-lens-flare blur-3xl opacity-55" />

          {/* Left Column */}
          <div className="lg:col-span-7 relative z-10 flex flex-col items-center lg:items-start text-center lg:text-left">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-blue-300 mb-3">
              Information Systems Student
            </p>

            <h1 className="font-serifDisplay text-6xl sm:text-8xl xl:text-[108px] font-normal tracking-tight text-white leading-[0.95] drop-shadow-[0_4px_24px_rgba(59,130,246,0.3)]">
              Portfolio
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
              Exploring Data, Systems &amp; Digital Innovation
            </p>

            <p className="mt-2.5 max-w-lg text-sm sm:text-[15px] text-blue-100/80 leading-relaxed font-normal">
              An Information Systems student passionate about technology,
              digital solutions, and analytical thinking. Continuously learning
              and building meaningful projects through creativity and
              collaboration.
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
              <div className="pointer-events-none absolute inset-8 rounded-full bg-blue-500/25 blur-3xl" />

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

        <div className="rounded-[28px] bg-gradient-to-r from-[#0D2558]/80 via-[#091B42]/85 to-[#071536]/90 border border-blue-400/35 p-7 sm:p-10 backdrop-blur-md shadow-[0_20px_50px_rgba(3,10,28,0.75)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-300/30 text-blue-200 text-xs font-semibold">
                <GraduationCap className="w-4 h-4" />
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
                  className="p-4 rounded-2xl bg-[#050E24]/80 border border-blue-400/25"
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

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {skillCategories.map((cat) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.title}
                className="rounded-3xl bg-gradient-to-b from-[#0D2558]/80 to-[#071536]/95 border border-blue-400/30 p-6 backdrop-blur-md hover:border-blue-300/60 transition-all duration-300 flex flex-col justify-between shadow-[0_14px_35px_rgba(3,10,28,0.65)]"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-300/35 flex items-center justify-center text-blue-300 shrink-0">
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
                        className="px-3 py-1.5 rounded-xl bg-[#050E24]/85 border border-blue-400/25 text-xs text-blue-100/90 hover:border-blue-300/60 hover:bg-blue-600/25 transition-colors"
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

        {/* Projects Grid Container (3 Columns) */}
        <div className="relative rounded-[28px] bg-gradient-to-b from-[#0D2558]/85 to-[#071536]/95 border border-blue-400/35 p-6 sm:p-10 shadow-[0_20px_60px_rgba(3,10,28,0.85)] backdrop-blur-md">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projects.map((project) => (
              <div
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="cursor-pointer group rounded-2xl overflow-hidden bg-gradient-to-b from-[#0E2861]/90 to-[#071433] border border-blue-400/25 hover:border-blue-300/70 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(37,99,235,0.35)] transition-all duration-300 flex flex-col justify-between"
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

                  <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#040B1C]/85 border border-blue-300/35 text-[11px] font-semibold text-blue-200 backdrop-blur-sm">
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
                          className="px-2.5 py-0.5 rounded-md bg-blue-500/20 text-[10px] font-medium text-blue-200"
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
          <div className="mt-8 rounded-2xl bg-[#06122E]/90 border border-blue-400/30 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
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
                    className="w-10 h-10 rounded-full bg-[#102A63] hover:bg-blue-500 border border-blue-300/30 flex items-center justify-center text-white shadow-inner transition-all hover:scale-110"
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pointer-events-none absolute -bottom-3 left-1/2 -translate-x-1/2 w-28 h-6 blue-lens-flare blur-md opacity-70" />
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {experiences.map((exp) => {
            const hasVisuals = exp.visualDocs && exp.visualDocs.length > 0;
            const hasCert = Boolean(exp.certificateUrl);
            const hasRoleProjects =
              exp.projectsInRole && exp.projectsInRole.length > 0;

            return (
              <div
                key={exp.id}
                onClick={() => setSelectedExperience(exp)}
                className="cursor-pointer group rounded-3xl bg-[#091B42]/80 border border-blue-400/30 p-6 sm:p-7 backdrop-blur-md hover:border-blue-300/70 hover:-translate-y-0.5 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full bg-blue-500/20 border border-blue-300/30 text-[11px] font-semibold text-blue-200">
                      {exp.type}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs text-blue-300">
                      <Calendar className="w-3.5 h-3.5" />
                      {exp.period}
                    </span>
                  </div>

                  <h3 className="mt-3 font-serifDisplay text-xl sm:text-2xl text-white group-hover:text-blue-200 transition-colors">
                    {exp.role}
                  </h3>
                  <p className="mt-1 flex items-center gap-2 text-xs sm:text-sm font-medium text-blue-200">
                    <Briefcase className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                    <span>{exp.organization}</span>
                  </p>

                  {/* Responsibilities */}
                  <ul className="mt-4 space-y-2">
                    {exp.responsibilities.map((resp, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-xs sm:text-sm text-blue-100/80 leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Projects & Publications During Organization/Committee */}
                  {hasRoleProjects && (
                    <div className="mt-4 pt-3.5 border-t border-blue-400/15">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-blue-300 mb-2 flex items-center gap-1.5">
                        <FolderKanban className="w-3.5 h-3.5" />
                        <span>Projects &amp; Publications</span>
                      </p>
                      <div className="space-y-2">
                        {exp.projectsInRole!.map((proj, pIdx) => (
                          <div
                            key={pIdx}
                            className="p-3 rounded-xl bg-[#050E24]/75 border border-blue-400/20 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                          >
                            <div>
                              <p className="text-xs font-semibold text-white">
                                {proj.title}
                              </p>
                              <p className="mt-0.5 text-[11px] text-blue-200/75 line-clamp-2 leading-relaxed">
                                {proj.description}
                              </p>
                            </div>

                            {proj.url && (
                              <a
                                href={proj.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-blue-600/80 hover:bg-blue-500 border border-blue-300/35 text-[11px] font-semibold text-white transition-colors shrink-0 self-start sm:self-center"
                              >
                                <span>{proj.linkLabel || "Open Link"}</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-5 pt-4 border-t border-blue-400/20 flex flex-wrap items-center justify-between gap-3 text-xs text-blue-200/80">
                  <span className="flex-1 min-w-[180px]">
                    <strong className="text-white">Highlight:</strong>{" "}
                    {exp.highlights}
                  </span>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {hasCert && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-[11px] font-semibold text-emerald-200">
                        <Award className="w-3.5 h-3.5 text-emerald-300" />
                        <span>Certificate</span>
                      </span>
                    )}

                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-500/20 group-hover:bg-blue-600 border border-blue-300/30 text-[11px] font-semibold text-white transition-colors">
                      {hasVisuals ? (
                        <>
                          <ImageIcon className="w-3.5 h-3.5 text-blue-200" />
                          <span>Visuals &amp; Details</span>
                        </>
                      ) : (
                        <>
                          <span>View Details</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </>
                      )}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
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
              className={`rounded-3xl p-6 border backdrop-blur-md flex flex-col justify-between ${
                cert.isPlaceholder
                  ? "bg-[#06122E]/60 border-dashed border-blue-400/30"
                  : "bg-gradient-to-b from-[#0D2558]/85 to-[#071536]/95 border-blue-300/45 shadow-[0_0_25px_rgba(37,99,235,0.2)]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-300/30 flex items-center justify-center text-blue-300">
                    <Award className="w-5 h-5" />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-blue-500/20 text-[11px] font-semibold text-blue-200">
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

              <div className="mt-6 pt-4 border-t border-blue-400/20">
                {!cert.isPlaceholder ? (
                  <a
                    href={cert.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-blue-600 hover:bg-blue-500 text-xs sm:text-sm font-semibold text-white transition-colors"
                  >
                    <span>View Certificate</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <span className="block w-full text-center px-4 py-2 rounded-full bg-white/5 text-blue-300/70 text-xs">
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
        <div className="rounded-[28px] bg-gradient-to-r from-[#0D2558]/90 via-[#102E6B]/85 to-[#091B42]/90 border border-blue-300/40 p-8 sm:p-10 text-center shadow-[0_20px_60px_rgba(3,10,28,0.85)]">
          <span className="px-3.5 py-1 rounded-full bg-blue-500/25 border border-blue-300/30 text-xs font-semibold text-blue-200">
            Get In Touch
          </span>
          <h2 className="mt-3 font-serifDisplay text-3xl sm:text-5xl text-white">
            Let&apos;s Connect!
          </h2>
          <p className="mt-3 max-w-2xl mx-auto text-xs sm:text-sm text-blue-100/80 leading-relaxed">
            I&apos;m always open to new opportunities, collaborations, and
            meaningful conversations about technology, data analytics, and
            digital innovation.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs sm:text-sm shadow-lg shadow-blue-600/30 transition-all"
            >
              <Send className="w-4 h-4" />
              <span>{personalInfo.email}</span>
            </a>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-blue-300/30 text-white font-semibold text-xs sm:text-sm transition-all"
            >
              <Linkedin className="w-4 h-4 text-blue-300" />
              <span>LinkedIn</span>
            </a>

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-blue-300/30 text-white font-semibold text-xs sm:text-sm transition-all"
            >
              <Github className="w-4 h-4 text-blue-300" />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </section>

      {/* =========================================================
          FOOTER & CHECKERBOARD
      ========================================================= */}
      <footer className="relative z-10 pt-2 pb-0">
        <div className="w-full px-6 sm:px-10 lg:px-16 pb-4 flex flex-col sm:flex-row items-center justify-between text-xs text-blue-200/70 gap-2">
          <span>{personalInfo.name} — Information Systems Student</span>
          <span>&copy; {new Date().getFullYear()} All rights reserved.</span>
        </div>

        <div className="w-full checkerboard-strip" />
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
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#091B42] border border-blue-400/40 p-6 sm:p-8 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close modal"
              className="absolute top-5 right-5 z-10 p-2 rounded-full bg-[#040B1C]/80 hover:bg-blue-600 text-white border border-blue-400/30 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <span className="px-3 py-1 rounded-full bg-blue-500/25 border border-blue-300/30 text-xs font-semibold text-blue-200">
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

              <div className="p-3.5 rounded-2xl bg-[#050E24]/80 border border-blue-400/25">
                <p className="text-[11px] font-bold uppercase tracking-wider text-blue-300">
                  My Role
                </p>
                <p className="mt-1 text-sm font-semibold text-white">
                  {selectedProject.myRole}
                </p>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-blue-300 mb-2 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5" />
                  <span>Key Features &amp; Deliverables</span>
                </p>
                <ul className="space-y-2">
                  {selectedProject.features.map((feat, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-xs sm:text-sm text-blue-100/85"
                    >
                      <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-blue-300 mb-2 flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5" />
                  <span>Technologies &amp; Tools</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-3 py-1 rounded-full bg-[#050E24] border border-blue-400/30 text-xs text-blue-200"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              {selectedProject.projectUrl && (
                <div className="pt-4 border-t border-blue-400/20">
                  <a
                    href={selectedProject.projectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-blue-600 hover:bg-blue-500 text-xs sm:text-sm font-semibold text-white transition-colors"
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
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#091B42] border border-blue-400/40 p-6 sm:p-8 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedExperience(null)}
              aria-label="Close modal"
              className="absolute top-5 right-5 z-10 p-2 rounded-full bg-[#040B1C]/80 hover:bg-blue-600 text-white border border-blue-400/30 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex flex-wrap items-center gap-2 pr-10">
              <span className="px-3 py-1 rounded-full bg-blue-600 text-xs font-semibold text-white">
                {selectedExperience.type}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-300/30 text-xs text-blue-200">
                <Calendar className="w-3.5 h-3.5" />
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
                    <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Projects & Publications During Role */}
            {selectedExperience.projectsInRole &&
              selectedExperience.projectsInRole.length > 0 && (
                <div className="mt-6 pt-5 border-t border-blue-400/20">
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-300 mb-3 flex items-center gap-1.5">
                    <FolderKanban className="w-3.5 h-3.5" />
                    <span>Projects &amp; Publications in This Role</span>
                  </p>
                  <div className="space-y-3">
                    {selectedExperience.projectsInRole.map((proj, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-2xl bg-[#050E24]/85 border border-blue-400/25 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="text-sm font-bold text-white">
                              {proj.title}
                            </p>
                            {proj.roleOrOutput && (
                              <span className="px-2.5 py-0.5 rounded-full bg-blue-500/20 border border-blue-300/30 text-[10px] font-semibold text-blue-200">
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
                            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white transition-colors shrink-0"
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
                <div className="mt-6 pt-5 border-t border-blue-400/20">
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-300 mb-3 flex items-center gap-1.5">
                    <ImageIcon className="w-3.5 h-3.5" />
                    <span>Visual Documentation &amp; Design Works</span>
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {selectedExperience.visualDocs.map((doc, idx) => {
                      const cardInner = (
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
                              <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#040B1C]/80 backdrop-blur-sm text-blue-200 text-[11px] font-medium border border-blue-400/30">
                                <span>Instagram</span>
                                <ExternalLink className="w-3 h-3" />
                              </span>
                            )}
                          </div>
                          <div className="p-3.5">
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
                          className="group block rounded-2xl overflow-hidden bg-[#050E24] border border-blue-400/30 hover:border-blue-400/70 transition-all duration-200 cursor-pointer"
                        >
                          {cardInner}
                        </a>
                      ) : (
                        <div
                          key={idx}
                          className="rounded-2xl overflow-hidden bg-[#050E24] border border-blue-400/30"
                        >
                          {cardInner}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

            {/* Proof of Participation / Committee Certificate */}
            {selectedExperience.certificateUrl && (
              <div className="mt-6 pt-5 border-t border-blue-400/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-[#050E24]/80 border border-blue-400/25 p-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-300/30 flex items-center justify-center text-blue-300 shrink-0">
                    <Award className="w-5 h-5" />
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
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white transition-colors shrink-0"
                >
                  <span>View Certificate</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}

            <div className="mt-5 p-4 rounded-2xl bg-blue-600/15 border border-blue-300/30 text-xs sm:text-sm text-blue-100">
              <strong className="text-white">Highlight:</strong>{" "}
              {selectedExperience.highlights}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}