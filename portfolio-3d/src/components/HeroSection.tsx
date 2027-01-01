"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const HeroScene = dynamic(
  () => import("@/components/HeroScene").then((m) => m.HeroScene),
  { ssr: false }
);

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden border-b border-[#27272A] pt-24 pb-16"
    >
      {/* Subtle studio ambient vignette */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_72%_42%,rgba(212,175,55,0.09),transparent_68%),radial-gradient(ellipse_45%_45%_at_18%_22%,rgba(226,232,240,0.045),transparent_70%)]"
        aria-hidden="true"
      />

      {/* Interactive 3D Canvas */}
      <HeroScene />

      {/* Editorial Foreground */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-10">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="font-mono-label mb-6 flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-[#D4AF37]"
          >
            <span className="inline-block h-[1px] w-8 bg-[#D4AF37]" />
            <span>{PROFILE.location}</span>
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[clamp(2.75rem,6.8vw,5.6rem)] font-bold leading-[0.96] tracking-[-0.04em] text-[#FAFAFA]"
          >
            Hi, I&apos;m {PROFILE.shortName}
            <span className="text-[#D4AF37]"> —</span>
            <br />
            <span className="bg-gradient-to-r from-[#FAFAFA] via-[#E2E8F0] to-[#D4AF37] bg-clip-text text-transparent">
              {PROFILE.role}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 max-w-xl text-base leading-relaxed text-[#A1A1AA] md:text-lg"
          >
            {PROFILE.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#works"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#FAFAFA] px-7 py-3.5 text-sm font-semibold text-[#09090B] transition-all hover:bg-[#D4AF37]"
            >
              <span>Selected Works</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full border border-[#27272A] bg-[#111114]/60 px-6 py-3.5 text-sm font-medium text-[#FAFAFA] backdrop-blur-md transition-all hover:border-[#D4AF37]/60 hover:text-[#D4AF37]"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </motion.div>
        </div>

        {/* Minimalist Bottom Metadata Row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="mt-20 flex flex-wrap items-center justify-between gap-6 border-t border-[#27272A]/80 pt-6 font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#71717A]"
        >
          <span>UPI Purwakarta · GPA {PROFILE.gpa}</span>
          <span>Move cursor to interact with 3D sculpture</span>
        </motion.div>
      </div>
    </section>
  );
}
