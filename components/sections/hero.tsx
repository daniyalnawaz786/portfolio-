"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  FileDown,
  Terminal,
  BrainCircuit,
  ScanEye,
  Rocket,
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
      className="relative flex min-h-screen items-center overflow-hidden pb-16 pt-20 sm:pt-24"
    >
      <AnimatedBackground />

      <div className="container">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="mx-auto flex max-w-3xl flex-col items-center text-center"
        >
          {/* Portrait — large editorial cutout: B&W over a glowing disc, color on hover */}
          <motion.div variants={item} className="group relative">
            <div className="relative h-96 w-80 sm:h-[30rem] sm:w-[27rem]">
              {/* Backlight — radial glows (no blur, so no square clipping) flowing like moving light */}
              <motion.div
                aria-hidden
                animate={{
                  x: ["-58%", "-42%", "-58%"],
                  y: [0, -18, 0],
                  opacity: [0.6, 1, 0.6],
                  scale: [1, 1.1, 1],
                }}
                transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-[30%] left-1/2 h-[160%] w-[180%]"
                style={{
                  background:
                    "radial-gradient(ellipse 50% 50% at center, rgba(251,191,36,0.40) 0%, rgba(245,158,11,0.14) 38%, transparent 66%)",
                }}
              />
              <motion.div
                aria-hidden
                animate={{
                  x: [-120, -10, -120],
                  y: [0, 30, 0],
                  opacity: [0.35, 0.85, 0.35],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1.2,
                }}
                className="absolute left-1/2 top-[2%] h-80 w-80"
                style={{
                  background:
                    "radial-gradient(circle, rgba(251,146,60,0.40) 0%, rgba(251,146,60,0.14) 40%, transparent 65%)",
                }}
              />
              <motion.div
                aria-hidden
                animate={{
                  x: [30, -60, 30],
                  y: [-10, 25, -10],
                  opacity: [0.3, 0.75, 0.3],
                }}
                transition={{
                  duration: 9.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 3,
                }}
                className="absolute -left-1/3 top-[35%] h-72 w-72"
                style={{
                  background:
                    "radial-gradient(circle, rgba(251,191,36,0.30) 0%, rgba(245,158,11,0.10) 42%, transparent 66%)",
                }}
              />

              <Image
                src="/profile.png"
                alt={`${siteConfig.name} — ${siteConfig.role}`}
                fill
                priority
                sizes="(min-width: 640px) 27rem, 20rem"
                className="object-contain object-bottom grayscale contrast-[1.05] transition-all duration-700 ease-out group-hover:grayscale-0"
                style={{
                  WebkitMaskImage:
                    "linear-gradient(to bottom, black 78%, transparent 98%), linear-gradient(to right, transparent 1%, black 14%, black 86%, transparent 99%)",
                  WebkitMaskComposite: "source-in",
                  maskImage:
                    "linear-gradient(to bottom, black 78%, transparent 98%), linear-gradient(to right, transparent 1%, black 14%, black 86%, transparent 99%)",
                  maskComposite: "intersect",
                }}
              />
            </div>

            {/* Floating specialty cards — desktop only */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="glass-strong absolute -left-56 top-6 hidden rounded-2xl p-4 shadow-card lg:block"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-500/15 text-brand-600 dark:text-brand-300">
                  <ScanEye className="h-5 w-5" />
                </span>
                <div className="text-left">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Computer Vision
                  </p>
                  <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                    TrOCR · YOLO
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1,
              }}
              className="glass-strong absolute -right-56 bottom-6 hidden rounded-2xl p-4 shadow-card lg:block"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-500/15 text-accent-600 dark:text-accent-400">
                  <BrainCircuit className="h-5 w-5" />
                </span>
                <div className="text-left">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    GenAI &amp; LLMs
                  </p>
                  <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                    RAG Pipelines
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 5.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 2,
              }}
              className="glass-strong absolute -right-56 -top-4 hidden rounded-2xl p-4 shadow-card lg:block"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-500/15 text-brand-600 dark:text-brand-300">
                  <Rocket className="h-5 w-5" />
                </span>
                <div className="text-left">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    MLOps &amp; Deployment
                  </p>
                  <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                    Docker · AWS
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          <motion.span variants={item} className="eyebrow mt-5">
            <Terminal className="h-3.5 w-3.5" />
            {siteConfig.name} · {siteConfig.role}
          </motion.span>

          <motion.h1
            variants={item}
            className="mt-4 font-display text-4xl font-bold leading-[1.08] tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl"
          >
            Building intelligent systems with{" "}
            <span className="text-gradient-animated">Deep Learning</span>,{" "}
            <span className="text-gradient-animated">Computer Vision</span> &{" "}
            <span className="text-gradient-animated">NLP</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg"
          >
            I design and ship production-oriented AI — from transformer-based
            OCR and real-time object detection to RAG-powered LLM assistants —
            taking models all the way from notebook to deployed application.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-7 flex flex-col gap-3 sm:flex-row"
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
            className="mt-10 grid w-full max-w-lg grid-cols-3 gap-6"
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
      </div>
    </section>
  );
}
