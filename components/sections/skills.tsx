"use client";

import { motion } from "framer-motion";
import { Section, SectionHeading } from "@/components/ui/section";
import { skillGroups } from "@/lib/content";

export function Skills() {
  return (
    <Section id="skills">
      <SectionHeading
        eyebrow="Tech Stack"
        title={
          <>
            Tools I use to{" "}
            <span className="text-gradient">build & ship AI</span>
          </>
        }
        description="A production-grade toolkit spanning deep learning, computer vision, NLP, cloud infrastructure and automation."
      />

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.08 } },
        }}
        className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {skillGroups.map(({ title, icon: Icon, skills }) => (
          <motion.div
            key={title}
            variants={{
              hidden: { opacity: 0, y: 20 },
              show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
            }}
            className="glass group rounded-xl p-6 transition-all hover:-translate-y-1 hover:border-brand-500/40 hover:shadow-glow-sm"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-500/10 text-brand-600 transition-colors group-hover:bg-brand-500 group-hover:text-white dark:text-brand-300">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                {title}
              </h3>
            </div>
            <ul className="mt-4 flex flex-wrap gap-2">
              {skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-md border border-slate-200 bg-white/60 px-3 py-1 font-mono text-xs font-medium text-slate-700 dark:border-brand-300/15 dark:bg-brand-400/[0.06] dark:text-slate-300"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
