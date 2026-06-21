"use client";

import { motion } from "framer-motion";
import { Section, SectionHeading } from "@/components/ui/section";
import { staggerContainer, staggerItem } from "@/components/ui/reveal";
import { services } from "@/lib/content";

export function Services() {
  return (
    <Section id="services">
      <SectionHeading
        eyebrow="Services"
        title={
          <>
            Solutions built around{" "}
            <span className="text-gradient">your business goals</span>
          </>
        }
        description="From analytics to production machine learning, here's how I help companies turn data into a competitive edge."
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
        className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
      >
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <motion.article
              key={service.title}
              variants={staggerItem}
              className="group relative overflow-hidden rounded-3xl glass p-6 transition-all duration-300 hover:-translate-y-2 hover:border-brand-500/40 hover:shadow-glow-sm"
            >
              {/* Hover gradient wash */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand-500/0 to-accent-500/0 opacity-0 transition-opacity duration-300 group-hover:from-brand-500/10 group-hover:to-accent-500/10 group-hover:opacity-100" />

              <div className="relative">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500/15 to-accent-500/15 text-brand-600 transition-all duration-300 group-hover:scale-110 group-hover:from-brand-600 group-hover:to-accent-500 group-hover:text-white dark:text-brand-300">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold text-slate-900 dark:text-white">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {service.description}
                </p>
              </div>
            </motion.article>
          );
        })}
      </motion.div>
    </Section>
  );
}
