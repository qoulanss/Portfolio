import React from "react";
import {
  Briefcase,
  Calendar,
  CheckCircle2,
  Award,
  ExternalLink,
  BookOpen,
} from "lucide-react";
import { experiences } from "@/data/portfolioData";
import RevealOnScroll from "./RevealOnScroll";

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-20 lg:py-28 bg-white border-b border-slate-100"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <RevealOnScroll>
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-primary">
              Leadership & Committees
            </span>
            <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-bold text-ink-dark tracking-tight">
              Experience & Organizational Activities
            </h2>
            <p className="mt-3 text-base text-ink-muted">
              Roles in student organizations, financial stewardship, journalism,
              and campus-wide event committees.
            </p>
          </div>
        </RevealOnScroll>

        {/* Vertical Timeline */}
        <div className="mt-12 relative border-l-2 border-brand-light ml-3 sm:ml-6 space-y-10">
          {experiences.map((exp, idx) => (
            <RevealOnScroll key={exp.id} delay={100 + idx * 80}>
              <div className="relative pl-8 sm:pl-10">
                {/* Timeline Dot */}
                <span className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-brand-primary ring-4 ring-brand-light" />

                <div className="p-6 sm:p-8 rounded-2xl bg-surface-offwhite border border-slate-200/80 hover:border-brand-primary/40 hover:shadow-md transition-all duration-300">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span className="inline-block px-3 py-1 rounded-full bg-brand-light text-brand-primary text-xs font-semibold mb-2">
                        {exp.type}
                      </span>
                      <h3 className="font-heading text-xl font-bold text-ink-dark">
                        {exp.role}
                      </h3>
                      <p className="mt-1 flex items-center gap-2 text-sm font-medium text-navy-dark">
                        <Briefcase className="w-4 h-4 text-brand-primary shrink-0" />
                        <span>{exp.organization}</span>
                      </p>
                    </div>

                    <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-ink-muted">
                      <Calendar className="w-3.5 h-3.5 text-brand-primary" />
                      <span>{exp.period}</span>
                    </div>
                  </div>

                  {/* Responsibilities List */}
                  <ul className="mt-5 space-y-2.5">
                    {exp.responsibilities.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-sm text-ink-dark/90 leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-brand-primary shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Projects / Publications in Role (e.g. E-Zines) */}
                  {exp.projectsInRole && exp.projectsInRole.length > 0 && (
                    <div className="mt-6 pt-5 border-t border-slate-200/70">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-navy-deep flex items-center gap-1.5 mb-3">
                        <BookOpen className="w-3.5 h-3.5 text-brand-primary" />
                        <span>Works & Publications</span>
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                        {exp.projectsInRole.map((proj, pIdx) => (
                          <div
                            key={pIdx}
                            className="p-4 rounded-xl bg-white border border-slate-200/80 flex flex-col justify-between gap-3"
                          >
                            <div>
                              {proj.roleOrOutput && (
                                <span className="inline-block text-[11px] font-semibold text-brand-primary bg-brand-light/70 px-2 py-0.5 rounded-md mb-1.5">
                                  {proj.roleOrOutput}
                                </span>
                              )}
                              <h5 className="font-heading text-sm font-bold text-ink-dark leading-snug">
                                {proj.title}
                              </h5>
                              <p className="mt-1.5 text-xs text-ink-muted leading-relaxed">
                                {proj.description}
                              </p>
                            </div>

                            {proj.url && (
                              <a
                                href={proj.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-primary hover:text-navy-deep transition-colors w-fit"
                              >
                                <span>{proj.linkLabel || "View Work"}</span>
                                <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Achievement / Highlight Note & Certificate Action */}
                  <div className="mt-5 pt-4 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs sm:text-sm text-ink-muted">
                      <span className="font-semibold text-navy-deep">
                        Key Contribution:{" "}
                      </span>
                      {exp.highlights}
                    </p>

                    {exp.certificateUrl && (
                      <a
                        href={exp.certificateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-navy-deep text-white hover:bg-brand-primary text-xs font-semibold transition-colors shrink-0"
                      >
                        <Award className="w-3.5 h-3.5" />
                        <span>
                          {exp.certificateTitle || "View Certificate"}
                        </span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}