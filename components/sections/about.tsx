"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Reveal, staggerContainer, staggerItem } from "@/components/ui/reveal";
import { focusAreas } from "@/lib/content";

export function About() {
  return (
    <Section id="about">
      <div className="grid items-center gap-14 lg:grid-cols-2">
        {/* Left — narrative */}
        <Reveal direction="right">
          <span className="eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
            About
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Passionate about{" "}
            <span className="text-gradient">intelligent, data-driven</span>{" "}
            solutions
          </h2>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">
            <p>
              I&apos;m an AI &amp; Machine Learning Engineer with hands-on
              experience across machine learning, deep learning, computer
              vision, natural language processing and data analytics. I enjoy
              solving complex problems and turning them into impactful AI
              applications.
            </p>
            <p>
              My work is production-oriented: transformer-based OCR that reads
              handwritten prescriptions, real-time YOLO detection pipelines,
              and RAG-powered LLM assistants — built with PyTorch and
              TensorFlow, containerized with Docker, and shipped through CI/CD
              onto cloud infrastructure.
            </p>
            <p>
              I&apos;m continuously learning emerging technologies — from MLOps
              and scalable deployment to the latest in generative AI — to
              deliver innovative solutions that actually make it to users.
            </p>
          </div>
        </Reveal>

        {/* Right — focus area grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-2 gap-4"
        >
          {focusAreas.map((area) => (
            <motion.div
              key={area}
              variants={staggerItem}
              className="glass group flex items-center gap-3 rounded-2xl p-4 transition-all hover:-translate-y-1 hover:border-brand-500/40 hover:shadow-glow-sm"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-500/10 text-brand-600 transition-colors group-hover:bg-brand-500 group-hover:text-white dark:text-brand-300">
                <CheckCircle2 className="h-5 w-5" />
              </span>
              <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                {area}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </Section>
  );
}
