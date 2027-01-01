"use client";

import { motion } from "framer-motion";
import { EXPERIENCE, PROFILE, SKILL_GROUPS } from "@/data/portfolio";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative border-b border-[#27272A] py-28 md:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
          {/* Left Column — Philosophy & Profile */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <p className="font-mono-label mb-4 text-[11px] uppercase tracking-[0.22em] text-[#D4AF37]">
              02 / About &amp; Expertise
            </p>
            <h2 className="font-display text-[clamp(2rem,4vw,3.1rem)] font-bold leading-[1.04] tracking-[-0.03em] text-[#FAFAFA]">
              Precision in hardware. Clarity in software.
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-[#A1A1AA] md:text-base">
              {PROFILE.philosophy}
            </p>

            <div className="glass-panel mt-10 flex items-center gap-5 rounded-2xl p-5">
              <img
                src="/portofolio-bayu/assets/profile.jfif"
                alt={PROFILE.name}
                className="h-16 w-16 rounded-xl border border-[#27272A] object-cover"
              />
              <div>
                <p className="font-display text-base font-bold text-[#FAFAFA]">
                  {PROFILE.university}
                </p>
                <p className="mt-0.5 text-xs text-[#A1A1AA]">{PROFILE.degree}</p>
                <p className="font-mono-label mt-1.5 text-[11px] text-[#D4AF37]">
                  GPA {PROFILE.gpa}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column — Experience & Skills */}
          <div className="space-y-14 lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <h3 className="font-mono-label mb-6 text-[11px] uppercase tracking-[0.2em] text-[#71717A]">
                Experience &amp; Leadership
              </h3>
              <div className="divide-y divide-[#27272A] border-t border-b border-[#27272A]">
                {EXPERIENCE.map((exp) => (
                  <div
                    key={exp.role}
                    className="group py-6 transition-colors hover:border-[#D4AF37]/40"
                  >
                    <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                      <h4 className="font-display text-lg font-bold text-[#FAFAFA] transition-colors group-hover:text-[#D4AF37]">
                        {exp.org}
                      </h4>
                      <span className="font-mono-label text-[11px] text-[#71717A]">
                        {exp.period}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-[#E4E4E7]">
                      {exp.role}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                      {exp.detail}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <h3 className="font-mono-label mb-6 text-[11px] uppercase tracking-[0.2em] text-[#71717A]">
                Core Disciplines
              </h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {SKILL_GROUPS.map((group) => (
                  <div
                    key={group.title}
                    className="glass-panel rounded-2xl p-5 transition-colors"
                  >
                    <h4 className="font-mono-label mb-4 text-[10px] uppercase tracking-[0.16em] text-[#D4AF37]">
                      {group.title}
                    </h4>
                    <ul className="space-y-2 text-sm text-[#D4D4D8]">
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
