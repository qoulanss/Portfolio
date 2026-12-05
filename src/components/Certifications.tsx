import React from "react";
import { Award, Calendar, ExternalLink, ShieldCheck } from "lucide-react";
import { certifications } from "@/data/portfolioData";
import RevealOnScroll from "./RevealOnScroll";

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="py-20 lg:py-28 bg-white border-b border-slate-100"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <RevealOnScroll>
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-primary">
              Credentials & Validation
            </span>
            <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-bold text-ink-dark tracking-tight">
              Certifications
            </h2>
            <p className="mt-3 text-base text-ink-muted">
              Verified professional certifications and continuous learning
              credentials.
            </p>
          </div>
        </RevealOnScroll>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, idx) => (
            <RevealOnScroll key={cert.id} delay={100 + idx * 80}>
              <div
                className={`h-full flex flex-col justify-between p-6 sm:p-7 rounded-2xl border transition-all duration-300 ${
                  cert.isPlaceholder
                    ? "bg-surface-offwhite/60 border-dashed border-slate-300"
                    : "bg-white border-slate-200 shadow-sm hover:border-brand-primary/50 hover:shadow-lg"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        cert.isPlaceholder
                          ? "bg-slate-200/70 text-slate-500"
                          : "bg-brand-light text-brand-primary"
                      }`}
                    >
                      {cert.isPlaceholder ? (
                        <Award className="w-6 h-6" />
                      ) : (
                        <ShieldCheck className="w-6 h-6" />
                      )}
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        cert.isPlaceholder
                          ? "bg-slate-200/70 text-slate-600"
                          : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                      }`}
                    >
                      {cert.isPlaceholder ? "Upcoming Slot" : "Verified"}
                    </span>
                  </div>

                  <p className="mt-5 text-xs font-bold uppercase tracking-wider text-brand-primary">
                    {cert.issuer}
                  </p>
                  <h3 className="mt-1.5 font-heading text-lg font-bold text-ink-dark leading-snug">
                    {cert.title}
                  </h3>

                  <div className="mt-4 space-y-1.5 text-xs text-ink-muted">
                    <p className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-brand-primary" />
                      <span>
                        <strong className="text-ink-dark">Issued:</strong>{" "}
                        {cert.issuedDate}
                      </span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-brand-primary" />
                      <span>
                        <strong className="text-ink-dark">Valid Until:</strong>{" "}
                        {cert.validUntil}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100">
                  {!cert.isPlaceholder ? (
                    <a
                      href={cert.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-navy-deep hover:bg-brand-primary text-white text-sm font-semibold transition-colors duration-200"
                    >
                      <span>View Certificate</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  ) : (
                    <span className="block w-full text-center px-4 py-2.5 rounded-xl bg-slate-100 text-slate-500 text-xs font-semibold">
                      Add PDF in portfolioData.ts
                    </span>
                  )}
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}