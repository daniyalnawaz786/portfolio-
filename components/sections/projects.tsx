"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Github, ExternalLink, Check, LineChart } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button";
import { projects, type Project } from "@/lib/content";
import { cn } from "@/lib/utils";

export function Projects() {
  return (
    <Section id="projects">
      <SectionHeading
        eyebrow="Featured Work"
        title={
          <>
            AI projects built{" "}
            <span className="text-gradient">end to end</span>
          </>
        }
        description="From transformer-based OCR and real-time detection to RAG-powered LLM assistants — each project covers the full journey: data, modeling, evaluation and deployment."
      />

      <div className="mt-14 space-y-10">
        {projects.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </div>
    </Section>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const reversed = index % 2 === 1;

  return (
    <Reveal>
      <article className="group glass-strong overflow-hidden rounded-2xl shadow-card transition-shadow duration-300 hover:shadow-glow-sm">
        <div
          className={cn(
            "grid items-stretch lg:grid-cols-2",
            reversed && "lg:[direction:rtl]"
          )}
        >
          {/* Visual / screenshot placeholder */}
          <div
            className={cn(
              "relative overflow-hidden p-2 lg:[direction:ltr]",
              project.image ? "self-center" : "min-h-[18rem]"
            )}
          >
            <div
              className={cn(
                "relative flex flex-col justify-between overflow-hidden rounded-xl p-6",
                project.image
                  ? "aspect-[1366/648] bg-[#0b0e14]"
                  : cn("h-full min-h-[16rem] bg-gradient-to-br", project.accent)
              )}
            >
              {/* Screenshot fills the panel when provided */}
              {project.image && (
                <Image
                  src={project.image}
                  alt={`${project.title} screenshot`}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="absolute inset-0 object-cover"
                />
              )}

              {/* Decorative grid + glow — only for the placeholder, not real screenshots */}
              {!project.image && (
                <>
                  <div className="absolute inset-0 bg-grid opacity-20" />
                  <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/20 blur-2xl" />
                </>
              )}

              <div className="relative flex items-center justify-between text-white">
                <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur">
                  {project.subtitle}
                </span>
                <LineChart className="h-6 w-6 opacity-80" />
              </div>

              {/* Mock dashboard window — fallback when no screenshot is set */}
              {!project.image && (
                <div className="relative mt-6 rounded-xl bg-white/95 p-4 shadow-xl dark:bg-slate-900/90">
                  <div className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <div className="mt-4 flex items-end gap-2">
                    {[55, 80, 40, 95, 65, 75].map((h, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ height: 0 }}
                        whileInView={{ height: `${h}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: idx * 0.07 }}
                        className="h-16 w-full rounded bg-gradient-to-t from-brand-500 to-accent-400"
                        style={{ height: `${(h / 100) * 4}rem` }}
                      />
                    ))}
                  </div>
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    {["Insights", "Models", "Reports"].map((label) => (
                      <div
                        key={label}
                        className="rounded-lg bg-slate-100 px-2 py-1.5 text-center text-[10px] font-medium text-slate-500 dark:bg-slate-800 dark:text-slate-400"
                      >
                        {label}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Content */}
          <div className="flex flex-col justify-center p-7 lg:p-10 lg:[direction:ltr]">
            <h3 className="font-display text-xl font-bold leading-snug text-slate-900 dark:text-white sm:text-2xl">
              {project.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {project.overview}
            </p>

            {/* Key features */}
            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {project.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                  {feature}
                </li>
              ))}
            </ul>

            {/* Tech badges */}
            <div className="mt-6 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-md border border-slate-200 bg-white/60 px-3 py-1 font-mono text-xs font-medium text-slate-700 dark:border-brand-300/15 dark:bg-brand-400/[0.06] dark:text-slate-300"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Actions */}
            <div className="mt-7 flex flex-wrap gap-3">
              <ButtonLink
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="h-4 w-4" />
                GitHub
              </ButtonLink>
              {project.demo && (
                <ButtonLink
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                >
                  <ExternalLink className="h-4 w-4" />
                  Live Demo
                </ButtonLink>
              )}
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}
