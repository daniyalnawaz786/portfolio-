"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  FileDown,
  Sparkles,
  BrainCircuit,
  ScanEye,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { AnimatedBackground } from "@/components/ui/animated-background";
import { siteConfig } from "@/lib/site";
import { stats } from "@/lib/content";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] },
  },
};

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pb-16 pt-32 sm:pt-36"
    >
      <AnimatedBackground />

      <div className="container">
        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Copy */}
          <motion.div variants={container} initial="hidden" animate="show">
            <motion.span variants={item} className="eyebrow">
              <Sparkles className="h-3.5 w-3.5" />
              {siteConfig.role}
            </motion.span>

            <motion.h1
              variants={item}
              className="mt-6 font-display text-4xl font-bold leading-[1.08] tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl"
            >
              Building intelligent systems with{" "}
              <span className="text-gradient-animated">Deep Learning</span>,{" "}
              <span className="text-gradient-animated">Computer Vision</span> &{" "}
              <span className="text-gradient-animated">NLP</span>
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg"
            >
              I design and ship production-oriented AI — from transformer-based
              OCR and real-time object detection to RAG-powered LLM assistants —
              taking models all the way from notebook to deployed application.
            </motion.p>

            <motion.div
              variants={item}
              className="mt-9 flex flex-col gap-3 sm:flex-row"
            >
              <ButtonLink href="#projects" size="lg">
                View My Work
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </ButtonLink>
              <ButtonLink
                href={siteConfig.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                size="lg"
              >
                <FileDown className="h-4 w-4" />
                Download Resume
              </ButtonLink>
            </motion.div>

            {/* Stats */}
            <motion.dl
              variants={item}
              className="mt-12 grid max-w-lg grid-cols-3 gap-6"
            >
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                    {s.value}
                  </dt>
                  <dd className="mt-1 text-xs leading-snug text-slate-500 dark:text-slate-400">
                    {s.label}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </motion.div>

          {/* Visual */}
          <HeroPortrait />
        </div>
      </div>
    </section>
  );
}

/** Portrait photo in a glass frame with floating specialty cards. */
function HeroPortrait() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="relative mx-auto w-full max-w-sm lg:max-w-md"
    >
      {/* Glow */}
      <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-tr from-brand-500/30 to-accent-500/30 blur-2xl" />

      {/* Portrait */}
      <div className="glass-strong relative overflow-hidden rounded-[2rem] p-2 shadow-card">
        <div className="relative aspect-square overflow-hidden rounded-[1.6rem]">
          <Image
            src="/profile.jpg"
            alt={`${siteConfig.name} — ${siteConfig.role}`}
            fill
            priority
            sizes="(min-width: 1024px) 28rem, 24rem"
            className="object-cover"
          />
        </div>
      </div>

      {/* Floating specialty card — top */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="glass-strong absolute -right-5 top-8 hidden rounded-2xl p-4 shadow-card sm:block"
      >
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-500/15 text-brand-600 dark:text-brand-300">
            <ScanEye className="h-5 w-5" />
          </span>
          <div>
            <p className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
              Computer Vision
            </p>
            <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
              TrOCR · YOLO · OpenCV
            </p>
          </div>
        </div>
      </motion.div>

      {/* Floating specialty card — bottom */}
      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="glass-strong absolute -bottom-6 -left-5 hidden rounded-2xl p-4 shadow-card sm:block"
      >
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-500/15 text-accent-600 dark:text-accent-400">
            <BrainCircuit className="h-5 w-5" />
          </span>
          <div>
            <p className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
              GenAI &amp; LLMs
            </p>
            <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
              RAG Pipelines
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
