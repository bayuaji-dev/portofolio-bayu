"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { PROFILE } from "@/data/portfolio";

const NAV_ITEMS = [
  { label: "Works", href: "#works" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-[#27272A] bg-[#09090B]/75 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 md:px-10">
        <a
          href="#top"
          className="font-display text-sm font-bold uppercase tracking-[0.2em] text-[#FAFAFA] transition-colors hover:text-[#D4AF37]"
        >
          {PROFILE.shortName}
          <span className="text-[#D4AF37]">.</span>
        </a>

        <nav className="hidden items-center gap-9 md:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#A1A1AA] transition-colors hover:text-[#FAFAFA]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href={PROFILE.cvPath}
          download="CV_Bayu_Aji_Wahyu_Utomo.pdf"
          className="rounded-full border border-[#27272A] bg-[#111114]/70 px-4 py-2 font-mono-label text-[11px] uppercase tracking-[0.14em] text-[#FAFAFA] transition-all hover:border-[#D4AF37]/70 hover:text-[#D4AF37]"
        >
          Resume ↗
        </a>
      </div>
    </motion.header>
  );
}
