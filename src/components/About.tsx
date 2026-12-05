import React from "react";
import { GraduationCap, Building2, Compass, Target } from "lucide-react";
import { personalInfo } from "@/data/portfolioData";
import RevealOnScroll from "./RevealOnScroll";

const iconMap = [GraduationCap, Building2, Compass, Target];

export default function About() {
  return (
    <section
      id="about"
      className="py-20 lg:py-28 bg-[#F0F6FF] border-b border-blue-100/80">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <RevealOnScroll>
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-primary">
              Get To Know Me
            </span>
            <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-bold text-ink-dark tracking-tight">
              About Me
            </h2>
          </div>
        </RevealOnScroll>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Narrative Card */}
          <RevealOnScroll className="lg:col-span-6" delay={100}>
            <div className="p-8 rounded-2xl bg-surface-offwhite border border-slate-200/80 shadow-sm space-y-5">
              <p className="text-base sm:text-lg text-ink-dark leading-relaxed">
                {personalInfo.aboutDescription}
              </p>
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                Bridging business needs and technical execution, my academic and
                organizational journey focuses on transforming structured data,
                clear system documentation, and user-centered design into
                impactful digital solutions.
              </p>
              <div className="pt-2 flex flex-wrap gap-2">
                {[
                  "Structured Analysis",
                  "Data-Driven Mindset",
                  "Cross-Functional Collaboration",
                  "Financial Accountability",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 rounded-lg bg-brand-light/70 text-navy-dark text-xs font-semibold"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </RevealOnScroll>

          {/* Right Key Highlights Grid */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {personalInfo.details.map((item, idx) => {
              const IconComponent = iconMap[idx % iconMap.length];
              return (
                <RevealOnScroll key={item.label} delay={150 + idx * 80}>
                  <div className="p-8 rounded-2xl bg-white border border-blue-100 shadow-sm space-y-5">
                    <div className="w-11 h-11 rounded-xl bg-brand-light text-brand-primary flex items-center justify-center mb-4">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                      {item.label}
                    </p>
                    <p className="mt-1.5 font-heading font-bold text-base text-ink-dark leading-snug">
                      {item.value}
                    </p>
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