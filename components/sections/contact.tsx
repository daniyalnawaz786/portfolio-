"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/lib/site";

const channels = [
  {
    label: "Email",
    value: siteConfig.email,
    href: siteConfig.social.email,
    icon: Mail,
  },
  {
    label: "Phone",
    value: siteConfig.phone,
    href: siteConfig.phoneHref,
    icon: Phone,
  },
  {
    label: "LinkedIn",
    value: "Connect with me",
    href: siteConfig.social.linkedin,
    icon: Linkedin,
  },
  {
    label: "GitHub",
    value: "View my code",
    href: siteConfig.social.github,
    icon: Github,
  },
  {
    label: "Instagram",
    value: "@daniyalnawaz_97",
    href: siteConfig.social.instagram,
    icon: Instagram,
  },
];

type Status = "idle" | "submitting" | "success" | "error";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    details: "",
  });

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    try {
      // Deliver the message via Web3Forms — it emails the submission
      // straight to siteConfig.email. No server required.
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: siteConfig.web3formsAccessKey,
          subject: `New project inquiry from ${form.name}${
            form.company ? ` (${form.company})` : ""
          }`,
          from_name: form.name,
          name: form.name,
          email: form.email,
          company: form.company || "Not provided",
          message: form.details,
        }),
      });

      const data = await res.json();

      if (data.success) {
        setStatus("success");
      } else {
        setStatus("error");
        setErrorMsg(
          data.message ||
            "Something went wrong sending your message. Please try again."
        );
      }
    } catch {
      setStatus("error");
      setErrorMsg(
        "Couldn't reach the server. Check your connection and try again."
      );
    }
  }

  return (
    <Section id="contact">
      <div className="relative overflow-hidden rounded-2xl glass-strong p-8 shadow-card sm:p-12">
        {/* Decorative glow */}
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-brand-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-accent-500/20 blur-3xl" />

        <div className="relative grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Left — invitation */}
          <Reveal direction="right">
            <span className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
              Contact
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Let&apos;s build something{" "}
              <span className="text-gradient">intelligent</span> together
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-600 dark:text-slate-400">
              Have an AI or machine learning project in mind — or a role
              you&apos;re hiring for? Tell me what you&apos;re working on and
              I&apos;ll get back to you within 24 hours.
            </p>

            <div className="mt-8 space-y-3">
              {channels.map(({ label, value, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={label === "Email" ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl glass p-4 transition-all hover:-translate-y-0.5 hover:border-brand-500/40"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500/10 text-brand-600 transition-colors group-hover:bg-brand-500 group-hover:text-white dark:text-brand-300">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xs font-medium text-slate-500 dark:text-slate-400">
                      {label}
                    </span>
                    <span className="block text-sm font-semibold text-slate-800 dark:text-slate-200">
                      {value}
                    </span>
                  </span>
                </a>
              ))}
            </div>

            <p className="mt-6 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
              <MapPin className="h-4 w-4 text-brand-500" />
              {siteConfig.location}
            </p>
          </Reveal>

          {/* Right — form */}
          <Reveal direction="left" delay={0.1}>
            {status === "success" ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex h-full flex-col items-center justify-center rounded-2xl glass p-10 text-center"
              >
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500">
                  <CheckCircle2 className="h-8 w-8" />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-slate-900 dark:text-white">
                  Message sent!
                </h3>
                <p className="mt-2 max-w-sm text-sm text-slate-600 dark:text-slate-400">
                  Thanks for reaching out — your message has landed in my inbox.
                  I&apos;ll reply within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setStatus("idle");
                    setErrorMsg("");
                    setForm({ name: "", email: "", company: "", details: "" });
                  }}
                  className="mt-6 text-sm font-semibold text-brand-600 hover:underline dark:text-brand-300"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl glass p-6 sm:p-8"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field
                    label="Name"
                    name="name"
                    placeholder="Jane Doe"
                    value={form.name}
                    onChange={(v) => setForm({ ...form, name: v })}
                    required
                  />
                  <Field
                    label="Email"
                    name="email"
                    type="email"
                    placeholder="jane@company.com"
                    value={form.email}
                    onChange={(v) => setForm({ ...form, email: v })}
                    required
                  />
                </div>
                <div className="mt-5">
                  <Field
                    label="Company"
                    name="company"
                    placeholder="Acme Inc. (optional)"
                    value={form.company}
                    onChange={(v) => setForm({ ...form, company: v })}
                  />
                </div>
                <div className="mt-5">
                  <label
                    htmlFor="details"
                    className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300"
                  >
                    Project Details
                  </label>
                  <textarea
                    id="details"
                    name="details"
                    rows={5}
                    required
                    placeholder="Tell me about your data, goals and timeline…"
                    value={form.details}
                    onChange={(e) =>
                      setForm({ ...form, details: e.target.value })
                    }
                    className="w-full resize-none rounded-2xl border border-slate-200 bg-white/70 px-4 py-3 text-sm text-slate-800 outline-none transition-colors placeholder:text-slate-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 dark:border-white/10 dark:bg-white/5 dark:text-white"
                  />
                </div>

                {status === "error" && (
                  <p className="mt-4 rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-600 dark:text-red-400">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-600 to-accent-500 px-7 py-3.5 text-sm font-semibold text-white shadow-glow-sm transition-all hover:shadow-glow disabled:opacity-70 sm:text-base"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending…
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </>
                  )}
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

type FieldProps = {
  label: string;
  name: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
  required?: boolean;
};

function Field({
  label,
  name,
  value,
  onChange,
  type = "text",
  placeholder,
  required,
}: FieldProps) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300"
      >
        {label}
        {required && <span className="text-brand-500"> *</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-2xl border border-slate-200 bg-white/70 px-4 py-3 text-sm text-slate-800 outline-none transition-colors placeholder:text-slate-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 dark:border-white/10 dark:bg-white/5 dark:text-white"
      />
    </div>
  );
}
