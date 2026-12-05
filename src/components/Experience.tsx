"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  Briefcase,
  Calendar,
  CheckCircle2,
  Award,
  ExternalLink,
  BookOpen,
  Images,
  ZoomIn,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { experiences, ExperienceVisualDoc } from "@/data/portfolioData";
import RevealOnScroll from "./RevealOnScroll";

interface LightboxState {
  docs: ExperienceVisualDoc[];
  currentIndex: number;
  eventName: string;
}

export default function Experience() {
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const closeLightbox = useCallback(() => setLightbox(null), []);

  const showPrev = useCallback(() => {
    setLightbox((prev) => {
      if (!prev) return null;
      const nextIndex =
        (prev.currentIndex - 1 + prev.docs.length) % prev.docs.length;
      return { ...prev, currentIndex: nextIndex };
    });
  }, []);

  const showNext = useCallback(() => {
    setLightbox((prev) => {
      if (!prev) return null;
      const nextIndex = (prev.currentIndex + 1) % prev.docs.length;
      return { ...prev, currentIndex: nextIndex };
    });
  }, []);

  useEffect(() => {
    if (!lightbox) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightbox, closeLightbox, showPrev, showNext]);

  const activeDoc = lightbox ? lightbox.docs[lightbox.currentIndex] : null;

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

                {/* Visual Documentation Gallery (Links to Instagram or Lightbox) */}
                  {exp.visualDocs && exp.visualDocs.length > 0 && (
                    <div className="mt-6 pt-5 border-t border-slate-800">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-sky-400 flex items-center gap-1.5 mb-3">
                        <Images className="w-3.5 h-3.5 text-brand-primary" />
                        <span>Visual Documentation & Design Works</span>
                      </h4>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {exp.visualDocs.map((doc, dIdx) => {
                          const cardContent = (
                            <>
                              <div className="aspect-[16/10] w-full overflow-hidden bg-slate-900 relative">
                                <img
                                  src={doc.imageUrl}
                                  alt={doc.title}
                                  loading="lazy"
                                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                                {doc.url ? (
                                  <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-sm text-white text-[11px] font-medium border border-white/10">
                                    <span>Instagram</span>
                                    <ExternalLink className="w-3 h-3" />
                                  </span>
                                ) : (
                                  <div className="absolute inset-0 bg-navy-deep/0 group-hover:bg-navy-deep/40 transition-colors duration-200 flex items-center justify-center">
                                    <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 w-9 h-9 rounded-full bg-white/95 text-navy-deep flex items-center justify-center shadow">
                                      <ZoomIn className="w-4 h-4" />
                                    </span>
                                  </div>
                                )}
                              </div>
                              <div className="p-4">
                                <h5 className="font-heading text-sm font-bold text-white group-hover:text-sky-400 transition-colors">
                                  {doc.title}
                                </h5>
                                {doc.caption && (
                                  <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
                                    {doc.caption}
                                  </p>
                                )}
                              </div>
                            </>
                          );

                          return doc.url ? (
                            <a
                              key={dIdx}
                              href={doc.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group block rounded-2xl overflow-hidden bg-[#061026] border border-slate-800 hover:border-sky-400/60 shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer"
                            >
                              {cardContent}
                            </a>
                          ) : (
                            <button
                              key={dIdx}
                              type="button"
                              onClick={() =>
                                setLightbox({
                                  docs: exp.visualDocs!,
                                  currentIndex: dIdx,
                                  eventName: exp.organization,
                                })
                              }
                              className="group block text-left rounded-2xl overflow-hidden bg-[#061026] border border-slate-800 hover:border-sky-400/60 shadow-sm hover:shadow-md transition-all duration-200"
                            >
                              {cardContent}
                            </button>
                          );
                        })}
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

      {/* Lightbox Modal (for items without external URL) */}
      {lightbox && activeDoc && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label={activeDoc.title}
        >
          <div
            className="relative w-full max-w-4xl bg-white rounded-2xl overflow-hidden shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-slate-100 bg-surface-offwhite">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-primary truncate">
                  {lightbox.eventName} • {lightbox.currentIndex + 1} /{" "}
                  {lightbox.docs.length}
                </p>
                <h3 className="font-heading text-sm sm:text-base font-bold text-ink-dark truncate">
                  {activeDoc.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={closeLightbox}
                className="p-2 rounded-lg text-ink-muted hover:text-ink-dark hover:bg-slate-200/70 transition-colors shrink-0"
                aria-label="Close preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-slate-900 flex items-center justify-center max-h-[70vh] min-h-[280px] overflow-hidden">
              <img
                src={activeDoc.imageUrl}
                alt={activeDoc.title}
                className="max-h-[70vh] w-auto max-w-full object-contain"
              />

              {lightbox.docs.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-navy-deep flex items-center justify-center shadow-lg transition-transform hover:scale-105"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-navy-deep flex items-center justify-center shadow-lg transition-transform hover:scale-105"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {activeDoc.caption && (
              <div className="px-5 py-3.5 bg-white border-t border-slate-100">
                <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                  {activeDoc.caption}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}