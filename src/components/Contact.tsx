import React from "react";
import { Mail, Linkedin, Github, Send, ArrowUpRight } from "lucide-react";
import { personalInfo } from "@/data/portfolioData";
import RevealOnScroll from "./RevealOnScroll";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative py-20 lg:py-28 bg-gradient-to-br from-navy-deep via-navy-deep to-navy-dark text-white overflow-hidden"
    >
      {/* Subtle Background Glow */}
      <div className="pointer-events-none absolute top-0 right-1/4 w-96 h-96 rounded-full bg-brand-primary/15 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <RevealOnScroll>
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">
              Get In Touch
            </span>
            <h2 className="mt-2 font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              Let&apos;s Connect!
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
              I&apos;m always open to new opportunities, collaborations, and
              meaningful conversations about technology and innovation.
            </p>

            {/* Primary Email CTA */}
            <div className="mt-8">
              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-brand-primary hover:bg-blue-500 text-white font-semibold text-base shadow-lg shadow-brand-primary/30 transition-all duration-200 hover:-translate-y-0.5"
              >
                <Send className="w-4 h-4" />
                <span>Send Me an Email</span>
              </a>
            </div>
          </div>
        </RevealOnScroll>

        {/* Contact Channels Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <RevealOnScroll delay={100}>
            <a
              href={`mailto:${personalInfo.email}`}
              className="flex flex-col justify-between p-6 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-brand-accent/50 transition-all duration-200 group"
            >
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-xl bg-brand-primary/20 text-brand-accent flex items-center justify-center">
                  <Mail className="w-5 h-5" />
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" />
              </div>
              <div className="mt-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Email
                </p>
                <p className="mt-1 font-heading font-bold text-sm text-white truncate">
                  {personalInfo.email}
                </p>
              </div>
            </a>
          </RevealOnScroll>

          <RevealOnScroll delay={180}>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col justify-between p-6 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-brand-accent/50 transition-all duration-200 group"
            >
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-xl bg-brand-primary/20 text-brand-accent flex items-center justify-center">
                  <Linkedin className="w-5 h-5" />
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" />
              </div>
              <div className="mt-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  LinkedIn
                </p>
                <p className="mt-1 font-heading font-bold text-sm text-white">
                  Qoulan Sadida
                </p>
              </div>
            </a>
          </RevealOnScroll>

          <RevealOnScroll delay={260}>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col justify-between p-6 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-brand-accent/50 transition-all duration-200 group"
            >
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-xl bg-brand-primary/20 text-brand-accent flex items-center justify-center">
                  <Github className="w-5 h-5" />
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" />
              </div>
              <div className="mt-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  GitHub
                </p>
                <p className="mt-1 font-heading font-bold text-sm text-white">
                  @qoulansadida
                </p>
              </div>
            </a>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}