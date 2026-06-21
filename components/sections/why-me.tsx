"use client";

import { motion } from "framer-motion";
import { Section, SectionHeading } from "@/components/ui/section";
import { staggerContainer, staggerItem } from "@/components/ui/reveal";
import { valueProps } from "@/lib/content";

export function WhyMe() {
  return (
    <Section id="why">
      <SectionHeading
        eyebrow="Why Work With Me"
        title={
          <>
            A partner focused on{" "}
            <span className="text-gradient">results, not just code</span>
          </>
        }
        description="What it's like to work together — and why startups, e-commerce brands and SMBs trust me with their data."
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
        className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
      >
        {valueProps.map((value, i) => {
          const Icon = value.icon;
          return (
            <motion.article
              key={value.title}
              variants={staggerItem}
              className="group relative overflow-hidden rounded-3xl glass p-7 transition-all duration-300 hover:-translate-y-2 hover:border-brand-500/40 hover:shadow-glow-sm"
            >
              <span className="pointer-events-none absolute right-4 top-3 font-display text-6xl font-bold text-slate-200/60 transition-colors group-hover:text-brand-500/20 dark:text-white/5">
                0{i + 1}
              </span>
              <span className="relative inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-accent-500 text-white shadow-glow-sm">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="relative mt-5 font-display text-lg font-semibold text-slate-900 dark:text-white">
                {value.title}
              </h3>
              <p className="relative mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {value.description}
              </p>
            </motion.article>
          );
        })}
      </motion.div>
    </Section>
  );
}
