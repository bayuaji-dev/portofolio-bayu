"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";

export function SelectedWorks() {
  const [active, setActive] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
    };
    if (active) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKey);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active]);

  return (
    <section
      id="works"
      className="relative border-b border-[#27272A] py-28 md:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono-label mb-4 text-[11px] uppercase tracking-[0.22em] text-[#D4AF37]">
              01 / Selected Works
            </p>
            <h2 className="font-display text-[clamp(2.2rem,4.5vw,3.6rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#FAFAFA]">
              Engineered to perform.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#A1A1AA]">
            A curated archive of robotics, TinyML wearables, industrial IoT, and
            human-centered product design.
          </p>
        </div>

        {/* Asymmetric Bento / Editorial Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          {PROJECTS.map((project, idx) => {
            const spanClass =
              idx === 0 || idx === 3 ? "md:col-span-7" : "md:col-span-5";
            return (
              <motion.button
                key={project.id}
                type="button"
                onClick={() => setActive(project)}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.7,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`glass-panel group flex flex-col overflow-hidden rounded-2xl text-left transition-all duration-500 hover:-translate-y-1 ${spanClass}`}
              >
                <div className="relative h-64 w-full overflow-hidden border-b border-[#27272A] bg-[#141418] md:h-72">
                  <img
                    src={project.cover}
                    alt={project.title}
                    style={{
                      objectPosition: project.coverPosition ?? "center",
                    }}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/70 via-transparent to-transparent" />
                  <div className="absolute left-5 top-5 flex items-center gap-2">
                    <span className="rounded-full border border-[#FAFAFA]/20 bg-[#09090B]/65 px-3 py-1 font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#FAFAFA] backdrop-blur-md">
                      {project.category}
                    </span>
                    {project.badge && (
                      <span className="rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/15 px-3 py-1 font-mono-label text-[10px] uppercase tracking-[0.12em] text-[#E6D08B] backdrop-blur-md">
                        {project.badge}
                      </span>
                    )}
                  </div>
                  <span className="absolute bottom-4 right-5 font-mono-label text-xs text-[#FAFAFA]/75">
                    {project.index} / {project.year}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-7">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-[#FAFAFA] transition-colors group-hover:text-[#D4AF37] md:text-2xl">
                      {project.title}
                    </h3>
                    <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-[#71717A] transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#D4AF37]" />
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                    {project.summary}
                  </p>
                  <div className="mt-auto flex flex-wrap gap-2 pt-6">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#27272A] px-2.5 py-1 font-mono-label text-[10px] text-[#A1A1AA]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Editorial Detail Modal */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#09090B]/85 p-4 backdrop-blur-md md:p-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#27272A] bg-[#111114] shadow-2xl"
            >
              <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[#27272A] bg-[#111114]/90 p-6 backdrop-blur-md">
                <div>
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <span className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#D4AF37]">
                      {active.category} · {active.year}
                    </span>
                    {active.badge && (
                      <span className="rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-2.5 py-0.5 font-mono-label text-[10px] text-[#E6D08B]">
                        {active.badge}
                      </span>
                    )}
                  </div>
                  <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#FAFAFA] md:text-3xl">
                    {active.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActive(null)}
                  aria-label="Close modal"
                  className="rounded-full border border-[#27272A] p-2 text-[#A1A1AA] transition-colors hover:border-[#D4AF37] hover:text-[#FAFAFA]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="space-y-8 p-6 md:p-8">
                <div className="overflow-hidden rounded-xl border border-[#27272A] bg-[#09090B]">
                  <img
                    src={active.cover}
                    alt={active.title}
                    style={{ objectPosition: active.coverPosition ?? "center" }}
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>

                <div>
                  <h4 className="font-mono-label mb-3 text-[11px] uppercase tracking-[0.18em] text-[#D4AF37]">
                    Overview
                  </h4>
                  <p className="text-sm leading-relaxed text-[#D4D4D8] md:text-base">
                    {active.overview}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono-label mb-3 text-[11px] uppercase tracking-[0.18em] text-[#D4AF37]">
                    Key Contributions
                  </h4>
                  <ul className="space-y-3 text-sm leading-relaxed text-[#A1A1AA]">
                    {active.contributions.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4AF37]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono-label mb-3 text-[11px] uppercase tracking-[0.18em] text-[#D4AF37]">
                    Stack &amp; Hardware
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {active.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#27272A] bg-[#09090B] px-3 py-1.5 font-mono-label text-[11px] text-[#E4E4E7]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {active.figmaUrl && (
                  <div>
                    <a
                      href={active.figmaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/50 bg-[#D4AF37]/10 px-5 py-2.5 text-sm font-medium text-[#E6D08B] transition-colors hover:bg-[#D4AF37] hover:text-[#09090B]"
                    >
                      <span>Open in Figma</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                )}

                {active.gallery.length > 0 && (
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {active.gallery.map((g) => (
                      <figure
                        key={g.src}
                        className={`overflow-hidden rounded-xl border border-[#27272A] bg-[#09090B] ${
                          g.full ? "md:col-span-2" : ""
                        }`}
                      >
                        <img
                          src={g.src}
                          alt={g.alt}
                          className={`w-full ${
                            g.full
                              ? "h-auto object-contain"
                              : "aspect-[4/3] object-cover"
                          }`}
                        />
                        <figcaption className="border-t border-[#27272A] px-4 py-2.5 font-mono-label text-[11px] text-[#A1A1AA]">
                          {g.caption}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
