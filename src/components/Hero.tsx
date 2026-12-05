"use client";

import React, { useState } from "react";
import { Download, Linkedin, Github, Mail, User } from "lucide-react";
import { personalInfo } from "@/data/portfolioData";

export default function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-between pt-28 pb-10 lg:pt-32 lg:pb-12 bg-[#060B19] text-white overflow-hidden"
    >
      {/* Ambient Radial Glow di Tengah Belakang Foto */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] sm:w-[460px] sm:h-[460px] rounded-full blur-[110px]"
        style={{
          background:
            "radial-gradient(circle, rgba(37,99,235,0.55) 0%, rgba(16,38,79,0.2) 60%, rgba(6,11,25,0) 100%)",
        }}
      />

      {/* Main 3-Column Split Layout */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 w-full flex-1 flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-4">
          {/* KIRI: Hello, I'm Qoulan Sadida */}
          <div className="lg:col-span-4 text-center lg:text-left order-1 lg:order-1 animate-fade-in-up">
            <p className="text-brand-accent font-medium text-base sm:text-lg tracking-wide">
              Hello, I&apos;m
            </p>
            <h1 className="mt-1 font-heading text-4xl sm:text-5xl xl:text-[54px] font-extrabold text-white leading-[1.1] tracking-tight">
              Qoulan
              <span className="block">Sadida</span>
            </h1>
            <p className="mt-4 text-xs sm:text-sm text-slate-400 max-w-xs mx-auto lg:mx-0 leading-relaxed">
              Information Systems Student at Universitas Negeri Semarang
            </p>
          </div>

          {/* TENGAH: Foto Potret Cutout + Bottom Fade */}
          <div className="lg:col-span-4 flex justify-center items-end order-3 lg:order-2 relative animate-fade-in-up">
            <div className="relative w-64 sm:w-80 lg:w-[370px] h-[360px] sm:h-[440px] lg:h-[500px] flex items-end justify-center">
              {!imgError ? (
                <img
                  src="/images/profile.png"
                  alt="Qoulan Sadida"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-contain object-bottom select-none drop-shadow-[0_12px_35px_rgba(37,99,235,0.35)]"
                />
              ) : (
                /* Fallback jika profile.png belum dimasukkan */
                <div className="w-64 h-80 sm:w-72 sm:h-96 rounded-t-full bg-gradient-to-b from-navy-dark/90 to-transparent border-t border-x border-brand-accent/30 flex flex-col items-center justify-center p-6 text-center">
                  <div className="w-20 h-20 rounded-full bg-brand-primary/25 border border-brand-accent/40 flex items-center justify-center mb-3">
                    <User className="w-10 h-10 text-brand-accent" />
                  </div>
                  <p className="text-xs font-semibold text-white">
                    Upload Transparent PNG
                  </p>
                  <p className="text-[11px] text-slate-400 mt-1">
                    Simpan foto tanpa background di{" "}
                    <code className="text-brand-accent">
                      public/images/profile.png
                    </code>
                  </p>
                </div>
              )}

              {/* Gradasi Halus di Bawah Foto agar menyatu dengan background */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#060B19] via-[#060B19]/75 to-transparent" />
            </div>
          </div>

          {/* KANAN: Aspiring Data & System Analyst */}
          <div className="lg:col-span-4 text-center lg:text-left lg:pl-6 order-2 lg:order-3 animate-fade-in-up">
            <p className="text-slate-300 font-medium text-base sm:text-lg tracking-wide">
              Aspiring
            </p>
            <h2 className="mt-1 font-heading text-3xl sm:text-4xl xl:text-[42px] font-extrabold leading-[1.12] tracking-tight">
              <span className="block text-brand-primary">Data &amp; System</span>
              <span className="block text-white">Analyst</span>
            </h2>
            <p className="mt-4 text-xs sm:text-sm text-slate-400 max-w-xs mx-auto lg:mx-0 leading-relaxed">
              Transforming data, business processes, and digital ideas into
              meaningful solutions.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Bar: Vertical Social Icons (Kiri) & RESUME Button (Kanan) */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-10 w-full flex items-end justify-between mt-4 lg:-mt-24">
        {/* Pojok Kiri Bawah: Vertical Social Icons */}
        <div className="flex flex-row lg:flex-col items-center gap-4 text-slate-400">
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hover:text-brand-accent transition-colors duration-200"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hover:text-brand-accent transition-colors duration-200"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            aria-label="Email"
            className="hover:text-brand-accent transition-colors duration-200"
          >
            <Mail className="w-5 h-5" />
          </a>
        </div>

        {/* Pojok Kanan Bawah: Minimalist RESUME Download */}
        <a
          href={personalInfo.cvPath}
          download="CV-Qoulan-Sadida.pdf"
          className="group inline-flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-slate-300 hover:text-white transition-colors duration-200"
        >
          <span>RESUME</span>
          <Download className="w-4 h-4 text-brand-accent group-hover:translate-y-0.5 transition-transform" />
        </a>
      </div>
    </section>
  );
}