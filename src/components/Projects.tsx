"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  FolderGit2,
  X,
  CheckCircle2,
  ExternalLink,
  Layers,
} from "lucide-react";
import { projects, ProjectItem } from "@/data/portfolioData";
import RevealOnScroll from "./RevealOnScroll";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="projects"
      className="py-20 lg:py-28 bg-surface-offwhite border-b border-slate-200/60"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <RevealOnScroll>
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-primary">
              Featured Portfolio
            </span>
            <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-bold text-ink-dark tracking-tight">
              Academic & Digital Projects
            </h2>
            <p className="mt-3 text-base text-ink-muted">
              Selected works spanning financial intelligence, business planning,
              village information systems, and machine learning research.
            </p>
          </div>
        </RevealOnScroll>

        {/* Projects Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => {
            const hasFailed = failedImages[project.id];
            return (
              <RevealOnScroll key={project.id} delay={100 + idx * 70}>
                <article className="h-full flex flex-col rounded-2xl bg-white border border-slate-200/90 overflow-hidden shadow-sm hover:shadow-xl hover:shadow-navy-deep/5 hover:-translate-y-1 transition-all duration-300 group">
                  {/* Project Thumbnail */}
                  <div className="relative h-52 w-full bg-gradient-to-br from-navy-deep to-navy-dark overflow-hidden">
                    {!hasFailed ? (
                      <img
                        src={project.thumbnail}
                        alt={project.title}
                        onError={() => handleImageError(project.id)}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      /* Sleek Visual Placeholder if thumbnail is not yet added */
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-hero-grid">
                        <div className="w-12 h-12 rounded-xl bg-brand-primary/20 border border-brand-accent/30 flex items-center justify-center mb-3">
                          <Layers className="w-6 h-6 text-brand-accent" />
                        </div>
                        <p className="font-heading font-bold text-white text-sm line-clamp-1">
                          {project.title}
                        </p>
                        <p className="text-[11px] text-slate-400 mt-1">
                          {project.thumbnail}
                        </p>
                      </div>
                    )}

                    {/* Category Badge */}
                    <div className="absolute top-3.5 left-3.5">
                      <span className="px-3 py-1 rounded-full bg-navy-deep/85 backdrop-blur-md text-brand-accent border border-white/15 text-xs font-semibold">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="font-heading text-xl font-bold text-ink-dark group-hover:text-brand-primary transition-colors line-clamp-2">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm text-ink-muted leading-relaxed flex-1">
                      {project.shortDescription}
                    </p>

                    {/* Tools Tags */}
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.tools.map((tool) => (
                        <span
                          key={tool}
                          className="px-2.5 py-1 rounded-md bg-slate-100 text-ink-dark/80 text-xs font-medium"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>

                    {/* Action Button */}
                    <div className="mt-6 pt-4 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-brand-light/70 hover:bg-brand-primary text-brand-primary hover:text-white font-semibold text-sm transition-colors duration-200"
                      >
                        <span>View Project</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </article>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-navy-deep/75 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-2xl border border-slate-200 p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close modal"
              className="absolute top-5 right-5 p-2 rounded-lg text-ink-muted hover:text-ink-dark hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="inline-block px-3 py-1 rounded-full bg-brand-light text-brand-primary text-xs font-semibold">
              {selectedProject.category}
            </span>

            <h3 className="mt-3 font-heading text-2xl sm:text-3xl font-bold text-ink-dark pr-8">
              {selectedProject.title}
            </h3>

            <p className="mt-4 text-sm sm:text-base text-ink-dark/90 leading-relaxed">
              {selectedProject.fullDescription}
            </p>

            {/* Scope & Objectives */}
            <div className="mt-6">
              <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-navy-deep">
                Project Scope & Objectives
              </h4>
              <ul className="mt-3 space-y-2.5">
                {selectedProject.objectives.map((obj, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-2.5 text-sm text-ink-muted"
                  >
                    <CheckCircle2 className="w-4 h-4 text-brand-primary shrink-0 mt-0.5" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tools */}
            <div className="mt-6">
              <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-navy-deep">
                Tools & Methodologies
              </h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {selectedProject.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-3 py-1.5 rounded-lg bg-surface-offwhite border border-slate-200 text-xs font-semibold text-ink-dark"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* Footer Actions */}
            <div className="mt-8 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-end gap-3">
              {selectedProject.repoUrl && (
                <a
                  href={selectedProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-navy-deep text-white hover:bg-brand-primary text-sm font-semibold transition-colors"
                >
                  <FolderGit2 className="w-4 h-4" />
                  <span>View Repository</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="px-5 py-2.5 rounded-xl border border-slate-200 text-ink-dark hover:bg-slate-50 text-sm font-semibold transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}