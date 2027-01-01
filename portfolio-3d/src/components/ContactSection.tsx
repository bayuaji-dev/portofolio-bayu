"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      const input = document.createElement("textarea");
      input.value = PROFILE.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <footer id="contact" className="relative overflow-hidden py-28 md:py-36">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_100%,rgba(212,175,55,0.09),transparent_70%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-mono-label mb-5 text-[11px] uppercase tracking-[0.22em] text-[#D4AF37]">
            03 / Contact
          </p>
          <h2 className="font-display max-w-4xl text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[0.98] tracking-[-0.04em] text-[#FAFAFA]">
            Let&apos;s build something{" "}
            <span className="bg-gradient-to-r from-[#D4AF37] to-[#E6D08B] bg-clip-text text-transparent">
              extraordinary.
            </span>
          </h2>

          <div className="mt-12 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={handleCopy}
              className="group inline-flex items-center gap-3 rounded-full bg-[#FAFAFA] px-7 py-4 text-sm font-semibold text-[#09090B] transition-all hover:bg-[#D4AF37]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>Copied to clipboard</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  <span>{PROFILE.email}</span>
                </>
              )}
            </button>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#27272A] bg-[#111114]/70 px-6 py-4 text-sm font-medium text-[#FAFAFA] transition-all hover:border-[#D4AF37]/70 hover:text-[#D4AF37]"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <a
              href={PROFILE.cvPath}
              download="CV_Bayu_Aji_Wahyu_Utomo.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-[#27272A] bg-[#111114]/70 px-6 py-4 text-sm font-medium text-[#FAFAFA] transition-all hover:border-[#D4AF37]/70 hover:text-[#D4AF37]"
            >
              <span>Download CV</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </motion.div>

        <div className="mt-24 flex flex-col justify-between gap-4 border-t border-[#27272A] pt-8 font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#71717A] sm:flex-row sm:items-center">
          <span>© 2027 {PROFILE.name}</span>
          <span>{PROFILE.location}</span>
        </div>
      </div>
    </footer>
  );
}
