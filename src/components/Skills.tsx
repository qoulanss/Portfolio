import React from "react";
import {
  BarChart3,
  Network,
  Briefcase,
  Layout,
  Database,
  Wallet,
  FileSpreadsheet,
  Code2,
  Figma,
  Palette,
  Film,
  FileText,
  GitBranch,
  LucideIcon,
} from "lucide-react";
import { technicalSkills, toolsList } from "@/data/portfolioData";
import RevealOnScroll from "./RevealOnScroll";

const iconRegistry: Record<string, LucideIcon> = {
  BarChart3,
  Network,
  Briefcase,
  Layout,
  Database,
  Wallet,
  FileSpreadsheet,
  Code2,
  Figma,
  Palette,
  Film,
  FileText,
  GitBranch,
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-20 lg:py-28 bg-surface-offwhite border-b border-slate-200/60"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <RevealOnScroll>
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-primary">
              Capabilities & Stack
            </span>
            <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-bold text-ink-dark tracking-tight">
              Skills & Tools
            </h2>
            <p className="mt-3 text-base text-ink-muted">
              Core competencies in information systems, analytical workflows,
              and modern digital productivity tools.
            </p>
          </div>
        </RevealOnScroll>

        {/* Technical Skills Category */}
        <div className="mt-12">
          <RevealOnScroll delay={80}>
            <h3 className="font-heading text-lg font-bold text-navy-deep flex items-center gap-2 mb-6">
              <span className="w-2 h-6 rounded-full bg-brand-primary inline-block" />
              Technical & Analytical Skills
            </h3>
          </RevealOnScroll>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {technicalSkills.map((skill, idx) => {
              const Icon = iconRegistry[skill.iconName] || BarChart3;
              return (
                <RevealOnScroll key={skill.name} delay={100 + idx * 60}>
                  <div className="h-full p-6 rounded-2xl bg-white border border-slate-200/90 hover:border-brand-primary/50 hover:shadow-lg hover:shadow-brand-primary/5 transition-all duration-300 group">
                    <div className="w-12 h-12 rounded-xl bg-brand-light/80 group-hover:bg-brand-primary text-brand-primary group-hover:text-white flex items-center justify-center transition-colors duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h4 className="mt-5 font-heading text-lg font-bold text-ink-dark">
                      {skill.name}
                    </h4>
                    <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                      {skill.description}
                    </p>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>

        {/* Tools & Software Category */}
        <div className="mt-16">
          <RevealOnScroll delay={100}>
            <h3 className="font-heading text-lg font-bold text-navy-deep flex items-center gap-2 mb-6">
              <span className="w-2 h-6 rounded-full bg-brand-accent inline-block" />
              Tools & Technologies
            </h3>
          </RevealOnScroll>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {toolsList.map((tool, idx) => {
              const Icon = iconRegistry[tool.iconName] || Code2;
              return (
                <RevealOnScroll key={tool.name} delay={80 + idx * 45}>
                  <div className="flex items-center gap-3.5 p-4 rounded-xl bg-white border border-slate-200/90 hover:border-brand-primary/50 hover:shadow-md transition-all duration-200">
                    <div className="w-10 h-10 rounded-lg bg-slate-100 text-navy-dark flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-brand-primary" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-heading font-bold text-sm text-ink-dark truncate">
                        {tool.name}
                      </p>
                      <p className="text-xs text-ink-muted truncate">
                        {tool.category}
                      </p>
                    </div>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}