"use client";

import { motion } from "framer-motion";
import { Section, SectionHeading } from "@/components/ui/section";
import { skills } from "@/lib/content";

export function Skills() {
  return (
    <Section id="skills">
      <SectionHeading
        eyebrow="Tech Stack"
        title={
          <>
            Tools I use to{" "}
            <span className="text-gradient">ship solutions</span>
          </>
        }
        description="A modern, production-grade toolkit spanning data engineering, machine learning, visualization and deployment."
      />

      <motion.ul
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.05 } },
        }}
        className="mx-auto mt-12 flex max-w-3xl flex-wrap justify-center gap-3"
      >
        {skills.map((skill) => (
          <motion.li
            key={skill}
            variants={{
              hidden: { opacity: 0, scale: 0.85, y: 12 },
              show: { opacity: 1, scale: 1, y: 0 },
            }}
            whileHover={{ y: -4, scale: 1.05 }}
            transition={{ duration: 0.25 }}
            className="cursor-default rounded-full glass px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-brand-500/40 hover:text-brand-600 dark:text-slate-200 dark:hover:text-white"
          >
            {skill}
          </motion.li>
        ))}
      </motion.ul>
    </Section>
  );
}
