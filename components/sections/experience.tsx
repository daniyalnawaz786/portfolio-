"use client";

import { motion } from "framer-motion";
import { Briefcase, ChevronRight, Compass } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { experience, careerFocus } from "@/lib/content";

export function Experience() {
  return (
    <Section id="experience">
      <SectionHeading
        eyebrow="Experience"
        title={
          <>
            Where I&apos;ve put skills{" "}
            <span className="text-gradient">to work</span>
          </>
        }
        description="Professional experience building automation and AI systems, and the direction I'm growing in."
      />

      <div className="mx-auto mt-14 max-w-3xl space-y-8">
        {experience.map((job) => (
          <Reveal key={`${job.role}-${job.company}`}>
            <article className="glass-strong rounded-2xl p-7 shadow-card sm:p-9">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-300">
                    <Briefcase className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white sm:text-xl">
                      {job.role}
                    </h3>
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                      {job.company}
                    </p>
                  </div>
                </div>
                <span className="rounded-md border border-slate-200 bg-white/60 px-3 py-1 font-mono text-xs font-semibold text-slate-600 dark:border-brand-300/15 dark:bg-brand-400/[0.06] dark:text-slate-300">
                  {job.period}
                </span>
              </div>

              <ul className="mt-6 space-y-3">
                {job.highlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
                  >
                    <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}

        {/* Career focus */}
        <Reveal delay={0.1}>
          <div className="glass rounded-2xl p-7 sm:p-9">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-500/10 text-accent-600 dark:text-accent-400">
                <Compass className="h-5 w-5" />
              </span>
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white sm:text-xl">
                Career Focus
              </h3>
            </div>
            <motion.ul
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.05 } },
              }}
              className="mt-5 flex flex-wrap gap-2.5"
            >
              {careerFocus.map((focus) => (
                <motion.li
                  key={focus}
                  variants={{
                    hidden: { opacity: 0, scale: 0.85 },
                    show: { opacity: 1, scale: 1 },
                  }}
                  className="rounded-md border border-slate-200 bg-white/60 px-4 py-1.5 font-mono text-xs font-semibold text-slate-700 dark:border-brand-300/15 dark:bg-brand-400/[0.06] dark:text-slate-300"
                >
                  {focus}
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
