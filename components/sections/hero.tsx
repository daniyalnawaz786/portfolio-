"use client";

import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, Sparkles, Activity } from "lucide-react";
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
            <motion.span
              variants={item}
              className="eyebrow"
            >
              <Sparkles className="h-3.5 w-3.5" />
              {siteConfig.role}
            </motion.span>

            <motion.h1
              variants={item}
              className="mt-6 font-display text-4xl font-bold leading-[1.08] tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl"
            >
              Helping Businesses Grow with{" "}
              <span className="text-gradient-animated">AI</span>,{" "}
              <span className="text-gradient-animated">Machine Learning</span> &{" "}
              <span className="text-gradient-animated">Data Analytics</span>
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg"
            >
              I build machine learning solutions, analytics dashboards,
              recommendation systems and business intelligence tools that help
              companies make smarter decisions.
            </motion.p>

            <motion.div
              variants={item}
              className="mt-9 flex flex-col gap-3 sm:flex-row"
            >
              <ButtonLink href="#work" size="lg">
                View My Work
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </ButtonLink>
              <ButtonLink href="#contact" variant="secondary" size="lg">
                <MessageCircle className="h-4 w-4" />
                Let&apos;s Talk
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
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}

/** Floating glass dashboard mockup with animated bars + metric cards. */
function HeroVisual() {
  const bars = [38, 62, 48, 78, 56, 90, 70];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="relative mx-auto w-full max-w-md lg:max-w-none"
    >
      {/* Glow */}
      <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-brand-500/30 to-accent-500/30 blur-2xl" />

      {/* Main panel */}
      <div className="glass-strong relative rounded-3xl p-6 shadow-card">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Revenue Forecast
            </p>
            <p className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              $284.6K
            </p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            <Activity className="h-3.5 w-3.5" />
            +18.2%
          </span>
        </div>

        {/* Animated bar chart */}
        <div className="mt-6 flex h-36 items-end justify-between gap-2.5">
          {bars.map((h, i) => (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              animate={{ height: `${h}%` }}
              transition={{
                duration: 0.8,
                delay: 0.6 + i * 0.08,
                ease: "easeOut",
              }}
              className="w-full rounded-t-lg bg-gradient-to-t from-brand-600 to-accent-400"
            />
          ))}
        </div>
        <div className="mt-3 flex justify-between text-[10px] font-medium text-slate-400">
          {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
            <span key={i}>{d}</span>
          ))}
        </div>
      </div>

      {/* Floating metric card — top */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="glass-strong absolute -right-4 -top-6 hidden rounded-2xl p-4 shadow-card sm:block"
      >
        <p className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
          Model Accuracy
        </p>
        <p className="font-display text-xl font-bold text-gradient">94.7%</p>
      </motion.div>

      {/* Floating metric card — bottom */}
      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="glass-strong absolute -bottom-6 -left-4 hidden rounded-2xl p-4 shadow-card sm:block"
      >
        <p className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
          Churn Reduced
        </p>
        <p className="font-display text-xl font-bold text-emerald-500">-23%</p>
      </motion.div>
    </motion.div>
  );
}
